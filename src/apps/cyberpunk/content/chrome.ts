import { artbookMessages } from '@cyberpunk/i18n/messages'
import type { ResetVisitsState } from '@cyberpunk/lib/reader'

import { PROFILE } from './profile'

const TEXT = artbookMessages.get().chrome

/** The reader chrome's phrasing: bars, drawer, announcer and the start-over controls. */
export const CHROME = {
  ...TEXT,
  wordmark: TEXT.wordmark(PROFILE.name),
  reset: TEXT.reset satisfies {
    label: string
    status: Record<ResetVisitsState, string>
    listHint: Record<ResetVisitsState, string>
  },
} as const
