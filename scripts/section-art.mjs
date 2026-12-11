// Usage: node scripts/section-art.mjs [group ...]
// Writes the landing home sections' night scenes from scripts/source/<group>-<id>.jpg to
// public/assets/brand/<group>-<id>-<width>.webp. The generated sources are 1280px wide, so the 1920
// master is upscaled; drop a sharper source in scripts/source/ and rerun. Groups, ids and widths
// match the `sectionArt` calls in src/apps/landing/content/home.ts. With no arguments every group is
// rendered; the services scenes keep their own script (services-art.mjs).
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const OUTPUT = 'public/assets/brand'
const QUALITIES = [82, 76, 70, 64, 58, 52]
const BUDGETS = { 1920: 220, 1280: 140, 960: 90, 640: 50 }
const GROUPS = {
  work: {
    ids: ['investment-platform', 'reporting-engine', 'call-tracking'],
    widths: [1920, 1280, 960, 640],
  },
  proof: { ids: ['orbit'], widths: [1920, 1280, 960] },
  contact: { ids: ['signal'], widths: [1920, 1280, 960] },
  approach: { ids: ['assess', 'design', 'enable', 'scale'], widths: [960, 640] },
  facts: { ids: ['experience', 'cloud', 'toolchain', 'credentials'], widths: [960, 640] },
}

const encode = async (master, width, budget) => {
  let buffer
  for (const quality of QUALITIES) {
    buffer = await sharp(master)
      .resize({ width, kernel: 'lanczos3' })
      .webp({ quality, effort: 6 })
      .toBuffer()
    if (buffer.length <= budget * 1024) break
  }
  return buffer
}

const render = async (name, widths) => {
  const master = await sharp(`scripts/source/${name}.jpg`)
    .resize(1920, 1080, { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .toBuffer()

  for (const width of widths) {
    const budget = BUDGETS[width]
    const buffer = await encode(master, width, budget)
    const output = path.join(OUTPUT, `${name}-${width}.webp`)
    await writeFile(output, buffer)
    const flag = buffer.length > budget * 1024 ? '  (over budget)' : ''
    console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
  }
}

const requested = process.argv.slice(2)
const unknown = requested.filter((group) => !(group in GROUPS))
if (unknown.length > 0) throw new Error(`Unknown group: ${unknown.join(', ')}`)

await mkdir(OUTPUT, { recursive: true })
for (const [group, { ids, widths }] of Object.entries(GROUPS)) {
  if (requested.length > 0 && !requested.includes(group)) continue
  for (const id of ids) await render(`${group}-${id}`, widths)
}
