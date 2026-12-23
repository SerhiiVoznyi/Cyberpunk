import { artbookMessages } from '@cyberpunk/i18n/messages'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().article.sheets

/** The entry sheet's teaser is the post summary, supplied by the page. */
export const ARTICLE_SHEETS = defineSheets({
  entry: { title: TEXT.entry },
  metadata: {
    title: TEXT.metadata,
    teaser: TEXT.metadataTeaser,
    treatment: 'ink',
  },
  related: {
    title: TEXT.related,
    teaser: TEXT.relatedTeaser,
    treatment: 'yellow',
    edge: 'notched',
  },
})
