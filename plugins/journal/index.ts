import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin } from 'vite'

import { type Locale, LOCALES } from '../../src/shared/i18n/locale'
import en from '../../src/shared/i18n/messages/en'
import pl from '../../src/shared/i18n/messages/pl'
import uk from '../../src/shared/i18n/messages/uk'
import { JOURNAL_DIR, journalDir } from '../../src/shared/posts/journal-layout'
import { compile, type Compiled } from './compile'
import { fixtures } from './fixtures'
import { orderSources, POSTS_DIR, readSources } from './sources'

export { publishedSources, type Source } from './sources'

/** `virtual:journal-manifests` maps each language to a lazy import of its own manifest module. */
const LOADERS_ID = 'virtual:journal-manifests'
const MANIFEST_ID = 'virtual:journal-manifest/'
const resolved = (id: string) => `\0${id}`
const manifestId = (locale: Locale) => `${MANIFEST_ID}${locale}`
const VIRTUAL_IDS = [LOADERS_ID, ...LOCALES.map(manifestId)]
const TAG_LABELS = { en: en.tags, uk: uk.tags, pl: pl.tags }
const ROUTE = `/${JOURNAL_DIR}/`
/** Files written at once at the end of a build. */
const WRITE_CONCURRENCY = 64

/**
 * Compiles the journal at build time, once per language: a small manifest module for the bundle, plus
 * paged JSON (index, tags, months, search shards, one file per entry) under `/journal/<locale>/`.
 */
export const journal = (): Plugin => {
  let root = process.cwd()
  let includeDrafts = false
  const compiled = new Map<Locale, Compiled>()
  const fixtureCount = Number(process.env.JOURNAL_FIXTURES ?? 0) || 0

  const build = (locale: Locale) => {
    let result = compiled.get(locale)
    if (!result) {
      const started = Date.now()
      result = compile(
        orderSources(
          [
            ...readSources(path.join(root, POSTS_DIR), locale, includeDrafts),
            ...fixtures(fixtureCount),
          ],
          includeDrafts,
        ),
        (tag) => TAG_LABELS[locale][tag] ?? tag,
      )
      compiled.set(locale, result)
      if (fixtureCount) {
        console.info(
          `[journal] ${locale}: ${result.manifest.total} entries, ${result.files.size} files in ${Date.now() - started} ms`,
        )
      }
    }
    return result
  }

  /** Every language's files, by path under the site root. */
  const allFiles = () =>
    LOCALES.flatMap((locale) =>
      [...build(locale).files].map(([name, body]): [string, string] => [
        `${journalDir(locale)}/${name}`,
        body,
      ]),
    )

  return {
    name: 'journal',

    configResolved(config) {
      root = config.root
      includeDrafts = config.command === 'serve'
    },

    resolveId(id) {
      return VIRTUAL_IDS.includes(id) ? resolved(id) : undefined
    },

    load(id) {
      if (id === resolved(LOADERS_ID)) {
        const loaders = LOCALES.map(
          (locale) => `  ${locale}: () => import('${manifestId(locale)}'),`,
        )
        return `export default {\n${loaders.join('\n')}\n}`
      }
      const locale = LOCALES.find((entry) => id === resolved(manifestId(entry)))
      return locale && `export default ${JSON.stringify(build(locale).manifest)}`
    },

    configureServer(server) {
      const dir = path.normalize(path.join(root, POSTS_DIR))
      server.watcher.add(dir)
      const refresh = (file: string) => {
        if (!path.normalize(file).startsWith(dir) || !file.endsWith('.md')) return
        compiled.clear()
        for (const id of VIRTUAL_IDS) {
          const module = server.moduleGraph.getModuleById(resolved(id))
          if (module) server.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('change', refresh)
      server.watcher.on('unlink', refresh)

      server.middlewares.use((request, response, next) => {
        const url = request.url?.split('?')[0] ?? ''
        if (!url.startsWith(ROUTE)) return next()
        const [segment, ...rest] = decodeURIComponent(url.slice(ROUTE.length)).split('/')
        const locale = LOCALES.find((entry) => entry === segment)
        const body = locale && build(locale).files.get(rest.join('/'))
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
      const queue = allFiles()
      const folders = new Set(
        queue.map(([name]) => path.dirname(path.join(outDir, name))),
      )
      await Promise.all([...folders].map((folder) => mkdir(folder, { recursive: true })))
      const worker = async () => {
        for (let next = queue.pop(); next; next = queue.pop()) {
          await writeFile(path.join(outDir, next[0]), next[1])
        }
      }
      await Promise.all(Array.from({ length: WRITE_CONCURRENCY }, worker))
    },
  }
}
