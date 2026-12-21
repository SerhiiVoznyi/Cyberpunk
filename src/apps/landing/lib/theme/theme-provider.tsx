import { type ReactNode, useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { useMantineColorScheme } from '@mantine/core'

import { REDUCED_MOTION_QUERY } from '@/shared/constants/media'
import {
  CYBERPUNK_COLORS,
  DEFAULT_DISPLAY,
  PRESET_SCHEME,
} from '@landing/constants/theme'
import { useMedia } from '@landing/lib/media/use-media'

import { applyDisplay, applyTheme } from './apply-theme'
import { derivePalette } from './custom-palette'
import type { DisplayKey, DisplaySettings } from './display'
import { LandingThemeContext } from './theme-context'
import { themePreferences as preferences } from './theme-preferences'
import type { CustomColors, CustomRole, PresetId, ThemeId } from './themes'

/**
 * Owns the landing theme: the preset, the custom palette, the display settings, Mantine's colour
 * scheme, and what lands on `<html>`. The inline script in index.html applies the same choice
 * before first paint; this keeps it in sync afterwards.
 */
export const LandingThemeProvider = ({ children }: { children: ReactNode }) => {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const [preset, setPreset] = useState<PresetId>(() => preferences.readPreset())
  const [custom, setCustom] = useState(() => preferences.readCustom())
  const palette = useMemo(() => derivePalette(custom.colors), [custom.colors])
  const [display, setDisplayState] = useState<DisplaySettings>(() =>
    preferences.readDisplay(),
  )
  const deviceReducesMotion = useMedia(REDUCED_MOTION_QUERY)

  const theme: ThemeId = custom.active ? 'custom' : preset
  const scheme = custom.active ? palette.scheme : PRESET_SCHEME[preset]
  const reduceMotion = deviceReducesMotion || display.motion === 'reduce'

  useLayoutEffect(() => applyDisplay(display), [display])

  useLayoutEffect(() => {
    if (colorScheme !== scheme) setColorScheme(scheme)
  }, [colorScheme, scheme, setColorScheme])

  useLayoutEffect(() => applyTheme(theme, palette), [theme, palette])

  const applyCustom = useCallback(
    (colors: CustomColors) => {
      const next = derivePalette(colors)
      // Pin the preset so a light custom palette, which rewrites Mantine's key, cannot change it later.
      preferences.writePreset(preset)
      preferences.writeCustom({
        active: true,
        colors,
        scheme: next.scheme,
        tokens: next.tokens,
      })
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
      preferences.writePreset(next)
      preferences.writeCustom({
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
        preferences.writeDisplay(next)
        return next
      }),
    [],
  )

  const resetDisplay = useCallback(() => {
    preferences.writeDisplay(DEFAULT_DISPLAY)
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
