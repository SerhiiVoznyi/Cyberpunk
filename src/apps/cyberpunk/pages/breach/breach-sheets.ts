import { defineSheets } from '@cyberpunk/lib/sheet-stack'

export const BREACH_SHEETS = defineSheets({
  protocol: {
    title: 'Breach protocol',
    teaser: 'Land the sequence to get in',
    treatment: 'ink',
    edge: 'notched',
  },
  manual: {
    title: 'How it works',
    teaser: 'Rows, columns, buffer',
    treatment: 'paper',
  },
})
