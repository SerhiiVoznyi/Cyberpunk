import { THEME_ATTRIBUTE, THEME_COLOR_SELECTOR } from '@landing/constants/dom'
import { THEME_COLOR, THEME_TOKEN_NAMES } from '@landing/constants/theme'

import type { DerivedPalette } from './custom-palette'
import { DISPLAY_KEYS, displayAttribute, type DisplaySettings } from './display'
import type { ThemeId } from './themes'

// What the provider writes to the document after first paint; index.html writes the same before it.

/** Puts every display setting on `<html>`; the returned function takes them off again. */
export const applyDisplay = (display: DisplaySettings) => {
  const root = document.documentElement
  for (const key of DISPLAY_KEYS) root.setAttribute(displayAttribute(key), display[key])
  return () => {
    for (const key of DISPLAY_KEYS) root.removeAttribute(displayAttribute(key))
  }
}

/**
 * Marks `<html>` for the themes styled by attribute, sets a custom palette's tokens inline, and
 * points the browser chrome colour at the theme. The returned function undoes all of it.
 */
export const applyTheme = (theme: ThemeId, palette: DerivedPalette) => {
  const root = document.documentElement
  if (theme === 'cyberpunk' || theme === 'custom')
    root.setAttribute(THEME_ATTRIBUTE, theme)
  if (theme === 'custom') {
    for (const name of THEME_TOKEN_NAMES)
      root.style.setProperty(name, palette.tokens[name])
    root.style.backgroundColor = palette.tokens['--landing-color-bg']
  }

  const fixed =
    theme === 'custom'
      ? palette.tokens['--landing-color-bg']
      : theme === 'system'
        ? null
        : THEME_COLOR[theme]
  document.querySelectorAll<HTMLMetaElement>(THEME_COLOR_SELECTOR).forEach((meta) => {
    meta.content =
      fixed ?? (meta.media.includes('dark') ? THEME_COLOR.dark : THEME_COLOR.light)
  })

  return () => {
    root.removeAttribute(THEME_ATTRIBUTE)
    for (const name of THEME_TOKEN_NAMES) root.style.removeProperty(name)
    root.style.removeProperty('background-color')
  }
}
