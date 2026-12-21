import { createTheme } from '@mantine/core'

export const MANTINE_THEME = createTheme({
  fontFamily: "'Source Sans 3', system-ui, sans-serif",
  fontFamilyMonospace: "'Share Tech Mono', ui-monospace, monospace",
  headings: { fontFamily: "'Chakra Petch', 'Source Sans 3', sans-serif" },
  primaryColor: 'yellow',
  defaultRadius: 0,
})

/** The NDA tooltip's width, in pixels. */
export const NDA_TOOLTIP_WIDTH = 280

/** The Journal index and search results. */
export const JOURNAL = {
  cardsPerPage: 12,
  /** Tags on the Frequencies sheet before the full index is searched. */
  tagsShown: 24,
  /** Months the Archive tree adds per "show more". */
  monthStep: 48,
  /** Placeholder cards while a page loads. */
  skeletonCards: 6,
} as const

/** Entries a chapter briefing on the Map lists. */
export const BRIEFING_ITEMS = 2

/** Stack items in the profile's Role rows. */
export const ROLE_STACK_ITEMS = 4

/** The map shows the newest entry; the Archive chapter opens the whole journal. */
export const LATEST_ON_MAP = 1
