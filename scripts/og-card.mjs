// Usage: node scripts/og-card.mjs [output.jpg]
// Renders the 1200x630 link-preview card for the whole site (og:image in index.html) from the
// LinkedIn banner in scripts/source/. The banner spans the full width; a blurred, cover-fit copy of
// it continues the sky above and below, so nothing is cropped where 1.91:1 is enforced.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024
const BANNER = 'scripts/source/linkedin-banner.jpg'
const FEATHER = 48

const render = async (output) => {
  const backdrop = await sharp(BANNER)
    .resize(WIDTH, HEIGHT, { fit: 'cover' })
    .blur(40)
    .toBuffer()

  const resized = await sharp(BANNER).resize({ width: WIDTH }).toBuffer()
  const { height } = await sharp(resized).metadata()
  const feather =
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}">
  <defs>
    <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="${FEATHER / height}" stop-color="#fff" stop-opacity="1"/>
      <stop offset="${1 - FEATHER / height}" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${height}" fill="url(#edge)"/>
</svg>`)
  const banner = await sharp(resized)
    .ensureAlpha()
    .composite([{ input: feather, blend: 'dest-in' }])
    .png()
    .toBuffer()

  const buffer = await sharp(backdrop)
    .composite([{ input: banner, top: Math.round((HEIGHT - height) / 2), left: 0 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer()

  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, buffer)
  const flag = buffer.length > MAX_BYTES ? '  (over budget)' : ''
  console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
}

await render(process.argv[2] ?? 'public/assets/og/site-card.jpg')
