import { defineSheets } from '@cyberpunk/lib/sheet-stack'

/** The index sheet's title follows the query; see `journalIndexTitle`. */
export const JOURNAL_SHEETS = defineSheets({
  index: {
    title: 'Index',
    teaser: 'Search every entry, newest first',
  },
  frequencies: {
    title: 'Frequencies',
    teaser: 'Filter the index by tag',
    treatment: 'yellow',
    edge: 'notched',
  },
  archive: {
    title: 'Archive',
    teaser: 'Browse by year and month',
    treatment: 'ink',
  },
})
