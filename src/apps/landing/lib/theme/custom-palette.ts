import { PALETTE_RULES as RULES } from '@landing/constants/theme'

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

export const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

const toRgb = (hex: string): Rgb => {
  const value = parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

const toHex = (rgb: readonly number[]) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`

/** Mixes `from` toward `to` by `amount` (0 to 1) in sRGB. */
const mix = (from: string, to: string, amount: number) => {
  const a = toRgb(from)
  const b = toRgb(to)
  return toHex(a.map((channel, i) => channel + (b[i] - channel) * amount))
}

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const value = channel / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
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
  if (worstContrast(color, backgrounds) >= RULES.minContrast)
    return { color, adjusted: false }
  for (let step = 1; step <= RULES.contrastSteps; step += 1) {
    const candidate = mix(color, toward, step / RULES.contrastSteps)
    if (worstContrast(candidate, backgrounds) >= RULES.minContrast)
      return { color: candidate, adjusted: true }
  }
  return { color: toward, adjusted: true }
}

/** The tone that reads on `backgrounds`: near-white or near-black, else pure white or black. */
const readableText = (backgrounds: readonly string[]) => {
  const near = bestOf([RULES.nearWhite, RULES.nearBlack], backgrounds)
  return worstContrast(near, backgrounds) >= RULES.minContrast
    ? near
    : bestOf([RULES.white, RULES.black], backgrounds)
}

/** Surfaces tint toward the text colour, unless that would cost the text its contrast. */
const surfacesFor = (background: string, text: string, scheme: ColorScheme) => {
  const away = luminance(text) > RULES.lightText ? RULES.black : RULES.white
  const tint = (amount: number) => {
    const toward = mix(background, text, amount)
    return contrast(text, toward) >= RULES.minContrast
      ? toward
      : mix(background, away, amount * 2)
  }
  return scheme === 'light'
    ? {
        surface: mix(background, RULES.white, RULES.surface.light),
        surfaceMuted: tint(RULES.surfaceMuted.light),
      }
    : { surface: tint(RULES.surface.dark), surfaceMuted: tint(RULES.surfaceMuted.dark) }
}

export const derivePalette = ({
  background,
  primary,
  accent,
}: CustomColors): DerivedPalette => {
  const adjustments: Adjustment[] = []
  const scheme: ColorScheme =
    contrast(background, RULES.white) >= contrast(background, RULES.black)
      ? 'dark'
      : 'light'

  let text = readableText([background])
  let { surface, surfaceMuted } = surfacesFor(background, text, scheme)
  if (worstContrast(text, [background, surface, surfaceMuted]) < RULES.minContrast) {
    text = bestOf([RULES.white, RULES.black], [background, surface, surfaceMuted])
    const surfaces = surfacesFor(background, text, scheme)
    surface = surfaces.surface
    surfaceMuted = surfaces.surfaceMuted
    adjustments.push('text')
  }
  const pageBackgrounds = [background, surface, surfaceMuted]

  const textMuted = ensureContrast(
    mix(text, background, RULES.textMuted),
    pageBackgrounds,
    text,
  ).color
  const border = mix(background, text, RULES.border[scheme])

  const link = ensureContrast(primary, pageBackgrounds, text)
  if (link.adjusted) adjustments.push('primary')
  const linkHover = ensureContrast(
    mix(link.color, text, RULES.linkHover),
    pageBackgrounds,
    text,
  ).color
  const onAccent = bestOf([RULES.white, RULES.nearBlack], [link.color, linkHover])

  const band = mix(accent, RULES.black, RULES.band[scheme])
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
      '--landing-color-success': RULES.success[scheme],
      '--landing-color-band': band,
      '--landing-color-on-band': onBand,
      '--landing-color-band-muted': ensureContrast(
        mix(onBand, band, RULES.bandMuted),
        [band],
        onBand,
      ).color,
      '--landing-color-band-accent': bandAccent.color,
      '--landing-color-band-border': mix(band, onBand, RULES.bandBorder),
      '--landing-shadow': RULES.shadow[scheme],
    },
  }
}
