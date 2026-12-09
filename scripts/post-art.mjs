// Usage: node scripts/post-art.mjs [slug ...]
// Writes the landing blog list's row art from scripts/source/post-<slug>.jpg to
// public/assets/art/journal/<slug>/list.webp, the path each post's `listCover` frontmatter points to.
// With no arguments every scripts/source/post-*.jpg is rendered. Existing journal art is never touched.
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const SOURCE = 'scripts/source'
const OUTPUT = 'public/assets/art/journal'
const WIDTH = 960
const BUDGET_KB = 60
const QUALITIES = [80, 74, 68, 62, 56, 50]

const render = async (slug) => {
  const master = await sharp(path.join(SOURCE, `post-${slug}.jpg`))
    .resize(WIDTH, Math.round((WIDTH * 9) / 16), { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.5 })
    .toBuffer()

  let buffer
  for (const quality of QUALITIES) {
    buffer = await sharp(master).webp({ quality, effort: 6 }).toBuffer()
    if (buffer.length <= BUDGET_KB * 1024) break
  }

  const folder = path.join(OUTPUT, slug)
  await mkdir(folder, { recursive: true })
  const output = path.join(folder, 'list.webp')
  await writeFile(output, buffer)
  const flag = buffer.length > BUDGET_KB * 1024 ? '  (over budget)' : ''
  console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
}

const requested = process.argv.slice(2)
const slugs =
  requested.length > 0
    ? requested
    : (await readdir(SOURCE))
        .filter((name) => name.startsWith('post-') && name.endsWith('.jpg'))
        .map((name) => name.slice('post-'.length, -'.jpg'.length))

for (const slug of slugs) await render(slug)
