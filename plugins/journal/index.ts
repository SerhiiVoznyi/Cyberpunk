import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin } from 'vite'

import { JOURNAL_DIR } from '../../src/shared/posts/journal-layout'
import { compile, type Compiled } from './compile'
import { fixtures } from './fixtures'
import { orderSources, POSTS_DIR, readSources } from './sources'

export { publishedSources, type Source } from './sources'

const VIRTUAL_ID = 'virtual:journal-manifest'
const RESOLVED_ID = `\0${VIRTUAL_ID}`
const ROUTE = `/${JOURNAL_DIR}/`
/** Files written at once at the end of a build. */
const WRITE_CONCURRENCY = 64

/**
 * Compiles the journal at build time: a small manifest module for the bundle, plus paged JSON
 * (index, tags, months, search shards, one file per entry) emitted under `/journal/`.
 */
export const journal = (): Plugin => {
  let root = process.cwd()
  let includeDrafts = false
  let compiled: Compiled | null = null
  const fixtureCount = Number(process.env.JOURNAL_FIXTURES ?? 0) || 0

  const build = () => {
    if (!compiled) {
      const started = Date.now()
      compiled = compile(
        orderSources(
          [...readSources(path.join(root, POSTS_DIR)), ...fixtures(fixtureCount)],
          includeDrafts,
        ),
      )
      if (fixtureCount) {
        console.info(
          `[journal] ${compiled.manifest.total} entries, ${compiled.files.size} files in ${Date.now() - started} ms`,
        )
      }
    }
    return compiled
  }

  return {
    name: 'journal',

    configResolved(config) {
      root = config.root
      includeDrafts = config.command === 'serve'
    },

    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined
    },

    load(id) {
      return id === RESOLVED_ID
        ? `export default ${JSON.stringify(build().manifest)}`
        : undefined
    },

    configureServer(server) {
      const dir = path.normalize(path.join(root, POSTS_DIR))
      server.watcher.add(dir)
      const refresh = (file: string) => {
        if (!path.normalize(file).startsWith(dir) || !file.endsWith('.md')) return
        compiled = null
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('change', refresh)
      server.watcher.on('unlink', refresh)

      server.middlewares.use((request, response, next) => {
        const url = request.url?.split('?')[0] ?? ''
        if (!url.startsWith(ROUTE)) return next()
        const body = build().files.get(decodeURIComponent(url.slice(ROUTE.length)))
        if (body === undefined) {
          response.statusCode = 404
          response.end()
          return
        }
        response.setHeader('Content-Type', 'application/json')
        response.setHeader('Cache-Control', 'no-cache')
        response.end(body)
      })
    },

    // A hundred thousand entries are too many to route through the bundler as assets,
    // so the JSON is written straight into the output folder once the bundle is on disk.
    async writeBundle(options) {
      const outDir = options.dir ?? path.join(root, 'dist')
      const queue = [...build().files]
      const folders = new Set(
        queue.map(([name]) => path.dirname(path.join(outDir, JOURNAL_DIR, name))),
      )
      await Promise.all([...folders].map((folder) => mkdir(folder, { recursive: true })))
      const worker = async () => {
        for (let next = queue.pop(); next; next = queue.pop()) {
          await writeFile(path.join(outDir, JOURNAL_DIR, next[0]), next[1])
        }
      }
      await Promise.all(Array.from({ length: WRITE_CONCURRENCY }, worker))
    },
  }
}
