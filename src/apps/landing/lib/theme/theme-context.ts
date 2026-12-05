import { createContext } from 'react'

import type { DerivedPalette } from './custom-palette'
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
}

export const LandingThemeContext = createContext<LandingThemeValue | null>(null)
