import { artbookMessages } from '@cyberpunk/i18n/messages'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().journal.sheets

/** The index sheet's title follows the query; see `journalIndexTitle`. */
export const JOURNAL_SHEETS = defineSheets({
  index: {
    title: TEXT.index,
    teaser: TEXT.indexTeaser,
  },
  frequencies: {
    title: TEXT.frequencies,
    teaser: TEXT.frequenciesTeaser,
    treatment: 'yellow',
    edge: 'notched',
  },
  archive: {
    title: TEXT.archive,
    teaser: TEXT.archiveTeaser,
    treatment: 'ink',
  },
})
