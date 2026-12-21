import { useState } from 'react'

import { useReader } from '../reader/use-reader'
import { breachSettingsFor } from './breach-config'

/** The preset for the current view, fixed for the life of the screen: a rotation mid-run must not swap the grid. */
export const useBreachSettings = () => {
  const { viewMode } = useReader()
  const [settings] = useState(() => breachSettingsFor(viewMode))
  return settings
}
