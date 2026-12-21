import type { DisplaySettings, FontId } from '@landing/lib/theme/display'
import type {
  ColorScheme,
  CustomColors,
  CustomRole,
  PresetId,
  ThemeId,
} from '@landing/lib/theme/themes'

export const PRESETS: readonly PresetId[] = ['system', 'light', 'dark', 'cyberpunk']

export const THEME_IDS: readonly ThemeId[] = [...PRESETS, 'custom']

/** Mantine's colour scheme per preset; `auto` follows the system. */
export const PRESET_SCHEME: Record<PresetId, ColorScheme | 'auto'> = {
  system: 'auto',
  light: 'light',
  dark: 'dark',
  cyberpunk: 'dark',
}

/** Cyberpunk 2077 colours: Night City black, signal yellow, cyan; also where a new custom palette starts. */
export const CYBERPUNK_COLORS: CustomColors = {
  background: '#0a0a0b',
  primary: '#fcee0a',
  accent: '#00f0ff',
}

/** The custom palette's colour pickers, in order. */
export const CUSTOM_ROLES: readonly CustomRole[] = ['background', 'primary', 'accent']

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

/** Browser chrome colour per theme (index.html sets the same); `system` keeps its light and dark pair. */
export const THEME_COLOR = {
  light: '#f8fafc',
  dark: '#0f172a',
  cyberpunk: '#0a0a0b',
} as const

/**
 * Every display setting's options. Each lands on `<html>` as `data-landing-<key>`; variables.sass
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

/** Text size options preview their own scale. */
export const SIZE_PREVIEW: Record<DisplaySettings['size'], string> = {
  sm: '0.9em',
  md: '1em',
  lg: '1.125em',
  xl: '1.25em',
}

/** Corner options draw a small corner in their own radius. */
export const CORNER_PREVIEW: Record<DisplaySettings['corners'], string> = {
  theme: 'var(--landing-theme-radius)',
  rounded: '0.5rem',
  soft: '1rem',
  sharp: '0',
}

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

/**
 * How the custom palette is derived from three colours (custom-palette.ts). Amounts are mix
 * ratios from 0 to 1; text pairs must reach `minContrast` (WCAG AA).
 */
export const PALETTE_RULES = {
  minContrast: 4.5,
  /** A colour short of `minContrast` moves toward the text colour in this many steps. */
  contrastSteps: 20,
  white: '#ffffff',
  black: '#000000',
  nearWhite: '#f8fafc',
  nearBlack: '#0f172a',
  /** Text brighter than this luminance counts as light. */
  lightText: 0.5,
  surface: { light: 0.7, dark: 0.08 },
  surfaceMuted: { light: 0.06, dark: 0.04 },
  textMuted: 0.3,
  border: { light: 0.14, dark: 0.18 },
  linkHover: 0.25,
  band: { light: 0.72, dark: 0.78 },
  bandMuted: 0.25,
  bandBorder: 0.16,
  success: { light: '#16a34a', dark: '#22c55e' },
  shadow: {
    light: '0 1px 2px rgb(15 23 42 / 0.05), 0 8px 24px rgb(15 23 42 / 0.06)',
    dark: '0 1px 2px rgb(0 0 0 / 0.3), 0 8px 24px rgb(0 0 0 / 0.25)',
  },
} as const
