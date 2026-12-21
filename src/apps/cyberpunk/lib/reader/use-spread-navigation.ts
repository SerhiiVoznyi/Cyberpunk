import { useContext } from 'react'

import { NavigationContext } from './navigation-context'

export const useSpreadNavigation = () => {
  const value = useContext(NavigationContext)
  if (!value) throw new Error('useSpreadNavigation must be used inside <NavigationProvider>.')
  return value
}
