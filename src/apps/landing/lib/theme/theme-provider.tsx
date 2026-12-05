import { type ReactNode, useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { useMantineColorScheme } from '@mantine/core'

import { derivePalette, THEME_TOKEN_NAMES } from './custom-palette'
import { LandingThemeContext } from './theme-context'
import { readCustom, readPreset, writeCustom, writePreset } from './theme-storage'
import {
  type CustomColors,
  type CustomRole,
  PRESET_SCHEME,
  type PresetId,
  SERPENT_COLORS,
  type ThemeId,
} from './themes'

/** Browser chrome colour per theme; `system` keeps the light and dark pair from index.html. */
const THEME_COLOR = { light: '#f8fafc', dark: '#0f172a', serpent: '#10083b' } as const

/**
 * Owns the landing theme: the preset (localStorage), the custom palette (sessionStorage), Mantine's
 * colour scheme, and what lands on `<html>`. The inline script in index.html applies the same
 * choice before first paint; this keeps it in sync afterwards.
 */
export const LandingThemeProvider = ({ children }: { children: ReactNode }) => {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const [preset, setPreset] = useState<PresetId>(readPreset)
  const [custom, setCustom] = useState(readCustom)
  const palette = useMemo(() => derivePalette(custom.colors), [custom.colors])

  const theme: ThemeId = custom.active ? 'custom' : preset
  const scheme = custom.active ? palette.scheme : PRESET_SCHEME[preset]

  useLayoutEffect(() => {
    if (colorScheme !== scheme) setColorScheme(scheme)
  }, [colorScheme, scheme, setColorScheme])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (theme === 'serpent' || theme === 'custom')
      root.setAttribute('data-landing-theme', theme)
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
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => {
        meta.content =
          fixed ?? (meta.media.includes('dark') ? THEME_COLOR.dark : THEME_COLOR.light)
      })

    return () => {
      root.removeAttribute('data-landing-theme')
      for (const name of THEME_TOKEN_NAMES) root.style.removeProperty(name)
      root.style.removeProperty('background-color')
    }
  }, [theme, palette])

  const applyCustom = useCallback(
    (colors: CustomColors) => {
      const next = derivePalette(colors)
      // Pin the preset so a light custom palette, which rewrites Mantine's key, cannot change it later.
      writePreset(preset)
      writeCustom({ active: true, colors, scheme: next.scheme, tokens: next.tokens })
      setCustom({ active: true, colors })
    },
    [preset],
  )

  const setTheme = useCallback(
    (next: ThemeId) => {
      if (next === 'custom') {
        applyCustom(custom.colors)
        return
      }
      writePreset(next)
      writeCustom({
        active: false,
        colors: custom.colors,
        scheme: palette.scheme,
        tokens: palette.tokens,
      })
      setPreset(next)
      setCustom((current) => ({ ...current, active: false }))
    },
    [applyCustom, custom.colors, palette],
  )

  const setCustomColor = useCallback(
    (role: CustomRole, value: string) => applyCustom({ ...custom.colors, [role]: value }),
    [applyCustom, custom.colors],
  )

  const resetCustom = useCallback(() => applyCustom(SERPENT_COLORS), [applyCustom])

  const value = useMemo(
    () => ({
      theme,
      custom: custom.colors,
      palette,
      setTheme,
      setCustomColor,
      resetCustom,
    }),
    [theme, custom.colors, palette, setTheme, setCustomColor, resetCustom],
  )

  return (
    <LandingThemeContext.Provider value={value}>{children}</LandingThemeContext.Provider>
  )
}
