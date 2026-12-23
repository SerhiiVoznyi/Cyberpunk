import { BREACH_COPY } from '@cyberpunk/content/breach'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

export const BREACH_SHEETS = defineSheets({
  protocol: {
    title: BREACH_COPY.protocol,
    teaser: BREACH_COPY.protocolTeaser,
    treatment: 'ink',
    edge: 'notched',
  },
  manual: {
    title: BREACH_COPY.manual,
    teaser: BREACH_COPY.manualTeaser,
    treatment: 'paper',
  },
})
