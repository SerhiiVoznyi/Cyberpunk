import { PROFILE } from '@cyberpunk/content/profile'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

export const CONTACT_SHEETS = defineSheets({
  channels: {
    title: 'Channels',
    teaser: PROFILE.availability.status,
    treatment: 'yellow',
    edge: 'notched',
  },
  signal: {
    title: 'Signal',
    teaser: 'Status, base, time zone, languages',
    treatment: 'ink',
  },
})
