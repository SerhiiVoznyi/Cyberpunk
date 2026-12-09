/** Landing themes: four presets and a visitor-made custom palette. Labels live in `content/appearance.ts`. */

export type PresetId = 'system' | 'light' | 'dark' | 'cyberpunk'
export type ThemeId = PresetId | 'custom'
export type ColorScheme = 'light' | 'dark'

/** The three colours a visitor picks for the custom theme. */
export type CustomColors = {
  background: string
  primary: string
  accent: string
}

export type CustomRole = keyof CustomColors

export const PRESETS: readonly PresetId[] = ['system', 'light', 'dark', 'cyberpunk']

export const THEME_IDS: readonly ThemeId[] = [...PRESETS, 'custom']

/** Mantine's colour scheme per preset; `auto` follows the system. */
export const PRESET_SCHEME: Record<PresetId, ColorScheme | 'auto'> = {
  system: 'auto',
  light: 'light',
  dark: 'dark',
  cyberpunk: 'dark',
}

/** Storage keys; the inline script in index.html reads the same names before first paint. */
export const THEME_STORAGE = {
  /** localStorage: the chosen preset, kept across visits. */
  preset: 'landing-theme',
  /** localStorage: Mantine's own key, read as a fallback for choices made before presets existed. */
  legacy: 'mantine-color-scheme-value',
  /** sessionStorage: the custom palette, kept for the browser session. */
  custom: 'landing-theme-custom',
  /** localStorage: text and layout settings (display.ts), kept across visits. */
  display: 'landing-display',
  /** localStorage: set once the "try a theme" callout has been dismissed or the popup opened. */
  hint: 'landing-theme-hint',
} as const

/** The retired Serpent preset's id; a stored choice of it now opens Cyberpunk. */
export const RETIRED_SERPENT = 'serpent'

/** Cyberpunk 2077 colours: Night City black, signal yellow, cyan; also where a new custom palette starts. */
export const CYBERPUNK_COLORS: CustomColors = {
  background: '#0a0a0b',
  primary: '#fcee0a',
  accent: '#00f0ff',
}

/**
 * Three swatches per theme card and on the header button: background, primary, accent. Cyberpunk shows
 * its yellow, cyan and red instead, since its near-black background would not read as a dot.
 */
export const THEME_SWATCHES: Record<
  Exclude<ThemeId, 'custom'>,
  readonly [string, string, string]
> = {
  system: ['#f8fafc', '#0f172a', '#0369a1'],
  light: ['#f8fafc', '#0369a1', '#0f172a'],
  dark: ['#0f172a', '#38bdf8', '#020617'],
  cyberpunk: ['#fcee0a', '#00f0ff', '#ff003c'],
}

/** A theme's three dots; Custom shows the visitor's own colours. */
export const swatchesFor = (id: ThemeId, custom: CustomColors): readonly string[] =>
  id === 'custom'
    ? [custom.background, custom.primary, custom.accent]
    : THEME_SWATCHES[id]
