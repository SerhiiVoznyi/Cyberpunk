import type { ThemeId } from './themes'

/**
 * Display settings from the Appearance popup's "Text and layout" section. They apply on top of every
 * theme and are kept on the device. Each lands on `<html>` as `data-landing-<key>`; variables.sass
 * reads those attributes, and the inline script in index.html applies the same values before first
 * paint, so keys and values here must match it.
 */
export const DISPLAY_OPTIONS = {
  size: ['sm', 'md', 'lg', 'xl'],
  heading: ['theme', 'jakarta', 'source', 'chakra', 'system'],
  body: ['theme', 'jakarta', 'source', 'chakra', 'system'],
  leading: ['compact', 'normal', 'relaxed'],
  corners: ['theme', 'rounded', 'soft', 'sharp'],
  motion: ['system', 'reduce'],
} as const

export type DisplayKey = keyof typeof DISPLAY_OPTIONS
export type DisplaySettings = { [K in DisplayKey]: (typeof DISPLAY_OPTIONS)[K][number] }
export type FontId = Exclude<DisplaySettings['heading'], 'theme'>

export const DISPLAY_KEYS = Object.keys(DISPLAY_OPTIONS) as DisplayKey[]

export const DEFAULT_DISPLAY: DisplaySettings = {
  size: 'md',
  heading: 'theme',
  body: 'theme',
  leading: 'normal',
  corners: 'theme',
  motion: 'system',
}

/** The fonts a theme uses when the visitor keeps "Theme default"; matches the theme blocks in variables.sass. */
export const THEME_FONTS: Record<ThemeId, { heading: FontId; body: FontId }> = {
  system: { heading: 'jakarta', body: 'jakarta' },
  light: { heading: 'jakarta', body: 'jakarta' },
  dark: { heading: 'jakarta', body: 'jakarta' },
  cyberpunk: { heading: 'chakra', body: 'jakarta' },
  custom: { heading: 'jakarta', body: 'jakarta' },
}

export const displayAttribute = (key: DisplayKey) => `data-landing-${key}`

/** The options of one setting, typed for that setting. */
export const optionsFor = <K extends DisplayKey>(key: K) =>
  DISPLAY_OPTIONS[key] as unknown as readonly DisplaySettings[K][]

const isOption = <K extends DisplayKey>(
  key: K,
  value: unknown,
): value is DisplaySettings[K] => (optionsFor(key) as readonly unknown[]).includes(value)

/** Keeps the valid stored values and falls back to the default for anything else. */
export const parseDisplay = (value: unknown): DisplaySettings => {
  const stored =
    value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
  const settings = { ...DEFAULT_DISPLAY }
  for (const key of DISPLAY_KEYS) {
    const candidate = stored[key]
    if (isOption(key, candidate)) Object.assign(settings, { [key]: candidate })
  }
  return settings
}
