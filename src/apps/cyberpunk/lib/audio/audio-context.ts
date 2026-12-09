import { createContext } from 'react'

import type { Track } from '@cyberpunk/content/soundtrack'

export type SoundtrackValue = {
  isAvailable: boolean
  track: Track | undefined
  trackNumber: number
  isPlaying: boolean
  isMuted: boolean
  /** The soundtrack started on its own and the reader has not touched a sound control yet. */
  isHinting: boolean
  togglePlay: () => void
  next: () => void
  previous: () => void
  toggleMute: () => void
}

export const SoundtrackContext = createContext<SoundtrackValue | null>(null)
