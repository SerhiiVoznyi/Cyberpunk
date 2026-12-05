// Usage: node scripts/og-card.mjs [output.png]
// Renders the 1200x630 link-preview card for the whole site (og:image in index.html).
// The copy mirrors src/shared/profile.ts and src/apps/landing/content/home.ts; rerun after changing it.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024
const LEFT = 80

const FONTS = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fonts')
const FAMILY = 'Plus Jakarta Sans'

const COPY = {
  kicker: 'SERHII VOZNYI  ·  PRINCIPAL AI-DRIVEN ENGINEER',
  headline: 'AI transformation that ships to production',
  pitch:
    'Strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
  status: 'Open to AI transformation engagements',
  domains: 'Fintech  ·  Banking  ·  Asset management  ·  Enterprise',
}

const COLOR = {
  bg: '#0f172a',
  text: '#f8fafc',
  muted: '#cbd5e1',
  accent: '#38bdf8',
  accentSoft: '#7dd3fc',
  grid: '#94a3b8',
}

const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const background = () => {
  const lines = []
  for (let x = 40; x < WIDTH; x += 40) lines.push(`<path d="M${x} 0V${HEIGHT}"/>`)
  for (let y = 40; y < HEIGHT; y += 40) lines.push(`<path d="M0 ${y}H${WIDTH}"/>`)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs>
    <radialGradient id="glow" cx="88%" cy="8%" r="70%">
      <stop offset="0" stop-color="#0369a1" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${COLOR.bg}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#fff" stop-opacity="1"/>
    </linearGradient>
    <mask id="gridMask"><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#fade)"/></mask>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLOR.bg}"/>
  <g stroke="${COLOR.grid}" stroke-opacity="0.09" stroke-width="1" mask="url(#gridMask)">${lines.join('')}</g>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
  <rect x="${LEFT}" y="372" width="72" height="6" rx="3" fill="${COLOR.accent}"/>
  <circle cx="${LEFT + 8}" cy="536" r="7" fill="#22c55e"/>
  <rect x="0" y="${HEIGHT - 8}" width="${WIDTH}" height="8" fill="${COLOR.accent}"/>
</svg>`)
}

const text = (value, { weight, size, color, width, spacing = 0, letterSpacing = 0 }) =>
  sharp({
    text: {
      text: `<span foreground="${color}" letter_spacing="${letterSpacing}">${escape(value)}</span>`,
      font: `${FAMILY} ${size}`,
      fontfile: path.join(FONTS, `PlusJakartaSans-${weight}.ttf`),
      width,
      dpi: 72,
      spacing,
      rgba: true,
    },
  })
    .png()
    .toBuffer()

const render = async (output) => {
  const layers = [
    {
      top: 88,
      input: await text(COPY.kicker, {
        weight: 'SemiBold',
        size: 22,
        color: COLOR.accentSoft,
        width: 1040,
        letterSpacing: 2048,
      }),
    },
    {
      top: 150,
      input: await text(COPY.headline, {
        weight: 'Bold',
        size: 76,
        color: COLOR.text,
        width: 960,
        spacing: -6,
      }),
    },
    {
      top: 410,
      input: await text(COPY.pitch, {
        weight: 'Medium',
        size: 26,
        color: COLOR.muted,
        width: 1060,
      }),
    },
    {
      top: 522,
      left: LEFT + 28,
      input: await text(COPY.status, {
        weight: 'SemiBold',
        size: 24,
        color: COLOR.text,
        width: 700,
      }),
    },
    {
      top: 568,
      input: await text(COPY.domains, {
        weight: 'Medium',
        size: 20,
        color: COLOR.muted,
        width: 1040,
      }),
    },
  ].map((layer) => ({ left: LEFT, ...layer }))

  const buffer = await sharp(background())
    .composite(layers)
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer()

  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, buffer)
  const flag = buffer.length > MAX_BYTES ? '  (over budget)' : ''
  console.info(`${Math.round(buffer.length / 1024)} KB  ${output}${flag}`)
}

await render(process.argv[2] ?? 'public/assets/og/site-card.png')
