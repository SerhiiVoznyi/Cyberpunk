// Usage: node scripts/work-art.mjs
// Writes the landing Selected work scenes from scripts/source/work-<id>.jpg to
// public/assets/brand/work-<id>-<width>.webp. The generated sources are 1280px wide, so the 1920
// master is upscaled; drop a sharper source in scripts/source/ and rerun. Ids and widths match
// WORK.art in src/apps/landing/content/home.ts.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const OUTPUT = 'public/assets/brand'
const QUALITIES = [82, 76, 70, 64, 58, 52]
const IDS = ['investment-platform', 'reporting-engine', 'call-tracking']
const SIZES = [
  { width: 1920, budget: 220 },
  { width: 1280, budget: 140 },
  { width: 960, budget: 90 },
  { width: 640, budget: 50 },
]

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

const render = async (id) => {
  const master = await sharp(`scripts/source/work-${id}.jpg`)
    .resize(1920, 1080, { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .toBuffer()

  for (const { width, budget } of SIZES) {
    const buffer = await encode(master, width, budget)
    const output = path.join(OUTPUT, `work-${id}-${width}.webp`)
    await writeFile(output, buffer)
    const flag = buffer.length > budget * 1024 ? '  (over budget)' : ''
    console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
  }
}

await mkdir(OUTPUT, { recursive: true })
for (const id of IDS) await render(id)
