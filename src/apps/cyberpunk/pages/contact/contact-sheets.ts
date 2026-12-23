import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().contactPage.sheets

export const CONTACT_SHEETS = defineSheets({
  channels: {
    title: TEXT.channels,
    teaser: PROFILE.availability.status,
    treatment: 'yellow',
    edge: 'notched',
  },
  signal: {
    title: TEXT.signal,
    teaser: TEXT.signalTeaser,
    treatment: 'ink',
  },
})
