import type { ResetVisitsState } from '@cyberpunk/lib/reader'

import { PROFILE } from './profile'

/** The reader chrome's phrasing: bars, drawer, announcer and the start-over controls. */
export const CHROME = {
  /** The chapter readout off the map, where no chapter applies. */
  unmapped: 'Unmapped',
  /** The toolbar title on the not-found page. */
  signalLost: 'Signal lost',
  signalLostAnnouncement: 'Signal lost: this spread does not exist',
  mainSite: 'Main site',
  wordmark: `${PROFILE.name}, back to the map`,
  reset: {
    label: 'Start over: clear reading progress',
    /** Announced as the control arms and clears; its label stays constant. */
    status: {
      idle: '',
      armed: 'Press again to clear your reading progress.',
      cleared: 'Reading progress cleared.',
    },
    /** The drawer list's visible hint. */
    listHint: { idle: 'Start over', armed: 'Press again', cleared: 'Cleared' },
  } satisfies {
    label: string
    status: Record<ResetVisitsState, string>
    listHint: Record<ResetVisitsState, string>
  },
} as const
