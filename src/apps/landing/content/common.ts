import { PROFILE_FACTS } from '@/shared/profile'

/** Phrasing several landing components share. */
export const COMMON = {
  /** Screen-reader note after a link that opens a new tab. */
  newTab: '(opens in a new tab)',
  /** The accessible name of a post's tag list. */
  tags: 'Tags',
  /** Between a post's date and reading time; decorative, so it is hidden from screen readers. */
  metaSeparator: ' · ',
  /** The wordmark link's accessible name. */
  homeLink: `${PROFILE_FACTS.name}, home`,
  /** Links into the Cyberpunk edition. */
  edition: 'Open the Cyberpunk edition',
} as const
