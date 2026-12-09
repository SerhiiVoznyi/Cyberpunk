import { createContext } from 'react'

import type { DerivedPalette } from './custom-palette'
import type { DisplayKey, DisplaySettings } from './display'
import type { CustomColors, CustomRole, ThemeId } from './themes'

export type LandingThemeValue = {
  /** The active theme: a preset, or `custom` while a custom palette is on for this session. */
  theme: ThemeId
  custom: CustomColors
  /** The custom palette's derived tokens and readability adjustments. */
  palette: DerivedPalette
  setTheme: (theme: ThemeId) => void
  setCustomColor: (role: CustomRole, value: string) => void
  resetCustom: () => void
  /** Text and layout settings, applied on top of every theme. */
  display: DisplaySettings
  setDisplay: <K extends DisplayKey>(key: K, value: DisplaySettings[K]) => void
  resetDisplay: () => void
  /** True when the device asks for reduced motion or the visitor turned motion down. */
  reduceMotion: boolean
}

export const LandingThemeContext = createContext<LandingThemeValue | null>(null)
