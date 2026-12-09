import { type ReactNode, useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { useMantineColorScheme } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

import { derivePalette, THEME_TOKEN_NAMES } from './custom-palette'
import {
  DEFAULT_DISPLAY,
  DISPLAY_KEYS,
  displayAttribute,
  type DisplayKey,
  type DisplaySettings,
} from './display'
import { LandingThemeContext } from './theme-context'
import {
  readCustom,
  readDisplay,
  readPreset,
  writeCustom,
  writeDisplay,
  writePreset,
} from './theme-storage'
import {
  type CustomColors,
  type CustomRole,
  CYBERPUNK_COLORS,
  PRESET_SCHEME,
  type PresetId,
  type ThemeId,
} from './themes'

/** Browser chrome colour per theme; `system` keeps the light and dark pair from index.html. */
const THEME_COLOR = { light: '#f8fafc', dark: '#0f172a', cyberpunk: '#0a0a0b' } as const

/**
 * Owns the landing theme: the preset (localStorage), the custom palette (sessionStorage), the
 * display settings (localStorage), Mantine's colour scheme, and what lands on `<html>`. The inline script in index.html applies the same
 * choice before first paint; this keeps it in sync afterwards.
 */
export const LandingThemeProvider = ({ children }: { children: ReactNode }) => {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const [preset, setPreset] = useState<PresetId>(readPreset)
  const [custom, setCustom] = useState(readCustom)
  const palette = useMemo(() => derivePalette(custom.colors), [custom.colors])

  const [display, setDisplayState] = useState<DisplaySettings>(readDisplay)
  const deviceReducesMotion = useMediaQuery(
    '(prefers-reduced-motion: reduce)',
    undefined,
    {
      getInitialValueInEffect: false,
    },
  )

  const theme: ThemeId = custom.active ? 'custom' : preset
  const scheme = custom.active ? palette.scheme : PRESET_SCHEME[preset]
  const reduceMotion = deviceReducesMotion || display.motion === 'reduce'

  useLayoutEffect(() => {
    const root = document.documentElement
    for (const key of DISPLAY_KEYS) root.setAttribute(displayAttribute(key), display[key])
    return () => {
      for (const key of DISPLAY_KEYS) root.removeAttribute(displayAttribute(key))
    }
  }, [display])

  useLayoutEffect(() => {
    if (colorScheme !== scheme) setColorScheme(scheme)
  }, [colorScheme, scheme, setColorScheme])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (theme === 'cyberpunk' || theme === 'custom')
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

  const resetCustom = useCallback(() => applyCustom(CYBERPUNK_COLORS), [applyCustom])

  const setDisplay = useCallback(
    <K extends DisplayKey>(key: K, value: DisplaySettings[K]) =>
      setDisplayState((current) => {
        const next = { ...current, [key]: value }
        writeDisplay(next)
        return next
      }),
    [],
  )

  const resetDisplay = useCallback(() => {
    writeDisplay(DEFAULT_DISPLAY)
    setDisplayState(DEFAULT_DISPLAY)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      custom: custom.colors,
      palette,
      setTheme,
      setCustomColor,
      resetCustom,
      display,
      setDisplay,
      resetDisplay,
      reduceMotion,
    }),
    [
      theme,
      custom.colors,
      palette,
      setTheme,
      setCustomColor,
      resetCustom,
      display,
      setDisplay,
      resetDisplay,
      reduceMotion,
    ],
  )

  return (
    <LandingThemeContext.Provider value={value}>{children}</LandingThemeContext.Provider>
  )
}
