import { defineSheets } from '@cyberpunk/lib/sheet-stack'

/** The entry sheet's teaser is the post summary, supplied by the page. */
export const ARTICLE_SHEETS = defineSheets({
  entry: { title: 'Entry' },
  metadata: {
    title: 'Metadata',
    teaser: 'Filed, read time, frequencies',
    treatment: 'ink',
  },
  related: {
    title: 'Related',
    teaser: 'More journal entries',
    treatment: 'yellow',
    edge: 'notched',
  },
})
