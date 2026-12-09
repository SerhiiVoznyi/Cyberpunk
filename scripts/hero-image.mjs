// Usage: node scripts/hero-image.mjs
// Writes the landing hero's night images, one composition per breakpoint, from
// scripts/source/hero-night-<variant>.jpg to public/assets/brand/hero-night-<variant>-<width>.webp.
// The generated sources are about 1280px wide, so masters are upscaled; drop a sharper source in
// scripts/source/ and rerun. Variants and sizes match HERO.photo in src/apps/landing/content/home.ts.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const OUTPUT = 'public/assets/brand'
const QUALITIES = [82, 76, 70, 64, 58, 52]

const VARIANTS = [
  { name: 'desktop', width: 3840, height: 2160, extra: 2560, budget: 600 },
  { name: 'laptop', width: 2560, height: 1440, extra: 1600, budget: 350 },
  { name: 'tablet', width: 2048, height: 1536, extra: 1280, budget: 300 },
  { name: 'phone', width: 1440, height: 2560, extra: 960, budget: 250 },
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

const render = async ({ name, width, height, extra, budget }) => {
  const master = await sharp(`scripts/source/hero-night-${name}.jpg`)
    .resize(width, height, { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .toBuffer()

  for (const size of [width, extra]) {
    const buffer = await encode(master, size, budget)
    const output = path.join(OUTPUT, `hero-night-${name}-${size}.webp`)
    await writeFile(output, buffer)
    const flag = buffer.length > budget * 1024 ? '  (over budget)' : ''
    console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
  }
}

await mkdir(OUTPUT, { recursive: true })
for (const variant of VARIANTS) await render(variant)
