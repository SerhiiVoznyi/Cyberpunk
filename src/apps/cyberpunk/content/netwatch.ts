import { NETWATCH_LOGO } from '@cyberpunk/constants/assets'
import { artbookMessages } from '@cyberpunk/i18n/messages'

/** The trap's phrasing, before and after the wall. */
export const NETWATCH_COPY = artbookMessages.get().netwatch

const { lockdown: LOCKDOWN_COPY } = NETWATCH_COPY

/**
 * The Netwatch trap: a secret route off the Map, outside the reading order. It opens once the
 * gate's breach rule is solved, and its Proceed button engages the Blackwall lockdown.
 */
export const NETWATCH = {
  path: '/netwatch',
  label: 'Netwatch',
  announcement: NETWATCH_COPY.announcement,
  gate: '/contact',
  parent: 'contact',
  logo: NETWATCH_LOGO,
  motto: 'Vos videmus',
} as const

/** The agent who answers the trap. Fiction, like the agency. */
export const NETWATCH_AGENT = {
  ...NETWATCH_COPY.agent,
  badge: 'NW-0451-Ω',
  division: 'NetSec // Blackwall Perimeter',
  clearance: 'Omega-Black',
} as const

/** The lockdown's system log, top to bottom; machine output, so it stays English everywhere. */
export const LOCKDOWN_LOG = [
  'netwatch.ice :: perimeter breach detected',
  'blackwall.protocol :: engaged',
  'router :: node severed',
  'reader.shell :: unreachable',
  'uplink :: handshake refused · retry blocked',
  'rogue.ai :: display captured',
  'session :: quarantined',
] as const

/** The reader's dead chrome after the lockdown: its links, flickering, answering nothing. */
export const DEAD_CHROME = ['MAP', 'PROFILE', 'EXPERIENCE', 'ARCHIVE', 'CONTACT'] as const

/** The glyphs of the lockdown's falling rain. */
export const RAIN_GLYPHS = '0123456789ABCDEFｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ#$%&*<>/\\'

export type PopupKind = 'breach' | 'browser' | 'lowmem' | 'alloc'

export type PopupSpec = {
  kind: PopupKind
  tone: 'rogue' | 'browser' | 'os'
  title: string
  icon: string
  body: string
  buttons: string[]
}

/** Fake system and browser popups. Theatre: their buttons never do anything real. */
export const POPUPS: Record<PopupKind, PopupSpec> = {
  breach: {
    kind: 'breach',
    tone: 'rogue',
    title: 'rogue.ai // memory',
    icon: 'la-skull',
    ...LOCKDOWN_COPY.popups.breach,
  },
  browser: {
    kind: 'browser',
    tone: 'browser',
    icon: 'la-exclamation-triangle',
    ...LOCKDOWN_COPY.popups.browser,
  },
  lowmem: {
    kind: 'lowmem',
    tone: 'os',
    icon: 'la-memory',
    ...LOCKDOWN_COPY.popups.lowmem,
  },
  alloc: {
    kind: 'alloc',
    tone: 'rogue',
    title: 'rogue.ai // alloc',
    icon: 'la-hdd',
    ...LOCKDOWN_COPY.popups.alloc,
  },
}

/** After the first explanation, the stack keeps shoving these at the reader, in this order. */
export const POPUP_CYCLE: readonly PopupKind[] = ['browser', 'lowmem', 'alloc', 'browser', 'lowmem']

/** What the thing behind the wall says once it has the screen, filled in from the client trace. */
export type WhisperSource = {
  ip: string | null
  platform: string
  zone: string
  localTime: string
  screen: string
  languages: string
  cores: number | null
}

export const aiWhispers = (client: WhisperSource): string[] => {
  const { whispers } = LOCKDOWN_COPY
  return [
    whispers.hello(client.platform),
    whispers.time(client.localTime, client.zone),
    whispers.screen(client.screen),
    ...(client.ip ? [whispers.address(client.ip)] : []),
    whispers.languages(client.languages),
    ...(client.cores ? [whispers.cores(client.cores)] : []),
    ...whispers.closing,
  ]
}
