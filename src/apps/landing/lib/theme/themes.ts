import { THEME_SWATCHES } from '@landing/constants/theme'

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

/** A theme's three dots; Custom shows the visitor's own colours. */
export const swatchesFor = (id: ThemeId, custom: CustomColors): readonly string[] =>
  id === 'custom'
    ? [custom.background, custom.primary, custom.accent]
    : THEME_SWATCHES[id]
