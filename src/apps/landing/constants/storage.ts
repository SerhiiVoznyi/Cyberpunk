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

/** The value `THEME_STORAGE.hint` holds once the callout is retired. */
export const HINT_SEEN = 'seen'

/** The retired Serpent preset's id; a stored choice of it now opens Cyberpunk. */
export const RETIRED_SERPENT = 'serpent'
