import { PROFILE_FACTS } from '@/shared/profile'
import { landingMessages } from '@landing/i18n/messages'

const TEXT = landingMessages.get().common

/** Phrasing several landing components share. */
export const COMMON = {
  ...TEXT,
  /** Between a post's date and reading time; decorative, so it is hidden from screen readers. */
  metaSeparator: ' · ',
  /** The wordmark link's accessible name. */
  homeLink: TEXT.homeLink(PROFILE_FACTS.name),
} as const
