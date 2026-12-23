import { artbookMessages } from '@cyberpunk/i18n/messages'

export const NDA = artbookMessages.get().nda

/** The aliases are the same in every language. */
export const CORPS = {
  arasaka: 'Arasaka',
  militech: 'Militech',
  nightCorp: 'Night Corp',
  kangTao: 'Kang Tao',
  ziggurat: 'Ziggurat',
  zetatech: 'Zetatech',
  petrochem: 'Petrochem',
} as const

export type CorpId = keyof typeof CORPS
