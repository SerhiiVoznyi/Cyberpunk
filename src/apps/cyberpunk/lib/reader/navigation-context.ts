import { createContext } from 'react'

import type { SpreadMeta } from '@cyberpunk/content/spreads'

/** The entry on screen: its filing position among all entries, and its title. */
type EntryPosition = { position: number; total: number; title: string }

type NavigationValue = {
  /** The chapter on screen (child pages count as their chapter), or -1 off the map. */
  index: number
  total: number
  spread: SpreadMeta | undefined
  entry: EntryPosition | null
  hasPrevious: boolean
  hasNext: boolean
  goPrevious: () => void
  goNext: () => void
  goMap: () => void
}

export const NavigationContext = createContext<NavigationValue | null>(null)
