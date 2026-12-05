import type { ColorScheme, CustomColors } from './themes'

/**
 * Derives every landing colour token from three visitor colours. Pure and DOM-free, so the result
 * can be stored and re-applied before first paint. Every text pair reaches WCAG AA (4.5:1): colours
 * that would fall short are moved toward the text colour, and each move is reported.
 */

export type ThemeTokens = Record<`--landing-${string}`, string>

export type Adjustment = 'primary' | 'accent' | 'text'

export type DerivedPalette = {
  scheme: ColorScheme
  tokens: ThemeTokens
  adjustments: readonly Adjustment[]
}

type Rgb = readonly [number, number, number]

const AA = 4.5
const WHITE = '#ffffff'
const BLACK = '#000000'
const NEAR_WHITE = '#f8fafc'
const NEAR_BLACK = '#0f172a'

/** Every token the custom theme sets inline; the presets set the same names in variables.sass. */
export const THEME_TOKEN_NAMES = [
  '--landing-color-bg',
  '--landing-color-surface',
  '--landing-color-surface-muted',
  '--landing-color-text',
  '--landing-color-text-muted',
  '--landing-color-border',
  '--landing-color-accent',
  '--landing-color-accent-hover',
  '--landing-color-on-accent',
  '--landing-color-focus',
  '--landing-color-success',
  '--landing-color-band',
  '--landing-color-on-band',
  '--landing-color-band-muted',
  '--landing-color-band-accent',
  '--landing-color-band-border',
  '--landing-shadow',
] as const

export const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

const toRgb = (hex: string): Rgb => {
  const value = parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

const toHex = (rgb: Rgb) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`

/** Mixes `from` toward `to` by `amount` (0 to 1) in sRGB. */
export const mix = (from: string, to: string, amount: number) => {
  const a = toRgb(from)
  const b = toRgb(to)
  return toHex(
    [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * amount) as [number, number, number],
  )
}

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const value = channel / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

const worstContrast = (color: string, backgrounds: readonly string[]) =>
  Math.min(...backgrounds.map((background) => contrast(color, background)))

/** The candidate with the best worst-case contrast against every background. */
const bestOf = (candidates: readonly string[], backgrounds: readonly string[]) =>
  candidates.reduce((best, candidate) =>
    worstContrast(candidate, backgrounds) > worstContrast(best, backgrounds)
      ? candidate
      : best,
  )

/** Moves `color` toward `toward` in small steps until it reaches AA on every background. */
const ensureContrast = (
  color: string,
  backgrounds: readonly string[],
  toward: string,
) => {
  if (worstContrast(color, backgrounds) >= AA) return { color, adjusted: false }
  for (let step = 1; step <= 20; step += 1) {
    const candidate = mix(color, toward, step / 20)
    if (worstContrast(candidate, backgrounds) >= AA)
      return { color: candidate, adjusted: true }
  }
  return { color: toward, adjusted: true }
}

/** The tone that reads on `backgrounds`: near-white or near-black, else pure white or black. */
const readableText = (backgrounds: readonly string[]) => {
  const near = bestOf([NEAR_WHITE, NEAR_BLACK], backgrounds)
  return worstContrast(near, backgrounds) >= AA
    ? near
    : bestOf([WHITE, BLACK], backgrounds)
}

/** Surfaces tint toward the text colour, unless that would cost the text its contrast. */
const surfacesFor = (background: string, text: string, scheme: ColorScheme) => {
  const away = luminance(text) > 0.5 ? BLACK : WHITE
  const tint = (amount: number) => {
    const toward = mix(background, text, amount)
    return contrast(text, toward) >= AA ? toward : mix(background, away, amount * 2)
  }
  return scheme === 'light'
    ? { surface: mix(background, WHITE, 0.7), surfaceMuted: tint(0.06) }
    : { surface: tint(0.08), surfaceMuted: tint(0.04) }
}

export const derivePalette = ({
  background,
  primary,
  accent,
}: CustomColors): DerivedPalette => {
  const adjustments: Adjustment[] = []
  const scheme: ColorScheme =
    contrast(background, WHITE) >= contrast(background, BLACK) ? 'dark' : 'light'

  let text = readableText([background])
  let { surface, surfaceMuted } = surfacesFor(background, text, scheme)
  if (worstContrast(text, [background, surface, surfaceMuted]) < AA) {
    text = bestOf([WHITE, BLACK], [background, surface, surfaceMuted])
    const surfaces = surfacesFor(background, text, scheme)
    surface = surfaces.surface
    surfaceMuted = surfaces.surfaceMuted
    adjustments.push('text')
  }
  const pageBackgrounds = [background, surface, surfaceMuted]

  const textMuted = ensureContrast(
    mix(text, background, 0.3),
    pageBackgrounds,
    text,
  ).color
  const border = mix(background, text, scheme === 'light' ? 0.14 : 0.18)

  const link = ensureContrast(primary, pageBackgrounds, text)
  if (link.adjusted) adjustments.push('primary')
  const linkHover = ensureContrast(
    mix(link.color, text, 0.25),
    pageBackgrounds,
    text,
  ).color
  const onAccent = bestOf([WHITE, NEAR_BLACK], [link.color, linkHover])

  const band = mix(accent, BLACK, scheme === 'light' ? 0.72 : 0.78)
  const onBand = readableText([band])
  const bandAccent = ensureContrast(accent, [band], onBand)
  if (bandAccent.adjusted) adjustments.push('accent')

  return {
    scheme,
    adjustments,
    tokens: {
      '--landing-color-bg': background,
      '--landing-color-surface': surface,
      '--landing-color-surface-muted': surfaceMuted,
      '--landing-color-text': text,
      '--landing-color-text-muted': textMuted,
      '--landing-color-border': border,
      '--landing-color-accent': link.color,
      '--landing-color-accent-hover': linkHover,
      '--landing-color-on-accent': onAccent,
      '--landing-color-focus': link.color,
      '--landing-color-success': scheme === 'light' ? '#16a34a' : '#22c55e',
      '--landing-color-band': band,
      '--landing-color-on-band': onBand,
      '--landing-color-band-muted': ensureContrast(
        mix(onBand, band, 0.25),
        [band],
        onBand,
      ).color,
      '--landing-color-band-accent': bandAccent.color,
      '--landing-color-band-border': mix(band, onBand, 0.16),
      '--landing-shadow':
        scheme === 'light'
          ? '0 1px 2px rgb(15 23 42 / 0.05), 0 8px 24px rgb(15 23 42 / 0.06)'
          : '0 1px 2px rgb(0 0 0 / 0.3), 0 8px 24px rgb(0 0 0 / 0.25)',
    },
  }
}
