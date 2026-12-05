import { useContext } from 'react'

import { LandingThemeContext } from './theme-context'

export const useLandingTheme = () => {
  const value = useContext(LandingThemeContext)
  if (!value) throw new Error('useLandingTheme must be used inside LandingThemeProvider')
  return value
}
