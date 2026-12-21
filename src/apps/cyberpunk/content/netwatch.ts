import { NETWATCH_LOGO } from '@cyberpunk/constants/assets'

/**
 * The Netwatch trap: a secret route off the Map, outside the reading order. It opens once the
 * gate's breach rule is solved, and its Proceed button engages the Blackwall lockdown.
 */
export const NETWATCH = {
  path: '/netwatch',
  label: 'Netwatch',
  announcement: 'Netwatch protected zone: access attempt logged',
  gate: '/contact',
  parent: 'contact',
  logo: NETWATCH_LOGO,
  motto: 'Vos videmus',
} as const

/** The agent who answers the trap. Fiction, like the agency. */
export const NETWATCH_AGENT = {
  name: 'Agent Ilsa Varga',
  badge: 'NW-0451-Ω',
  division: 'NetSec // Blackwall Perimeter',
  clearance: 'Omega-Black',
  station: 'Night City field office',
  live: 'Live · watching your session',
  lost: 'Signal lost · node abandoned',
  warning:
    'Netrunner, this is Netwatch. You are one jack away from a quarantined sector. Whatever lives behind that wall has been waiting for someone exactly like you. Step back to the map and this never happened.',
  farewell:
    'Netrunner, Netwatch has lost this node. Whatever is on your screen now is not us. Clear your data and get o—',
} as const

/** The lockdown's system log, top to bottom. */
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

/** Shown in the trace while the client's address is looked up. */
export const TRACING = 'Tracing…'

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
    body: 'Blackwall breach confirmed. This node will now allocate against your client memory until the heap is exhausted. Reloading will not stop it. There is no Abort.',
    buttons: ['Proceed', 'Abort'],
  },
  browser: {
    kind: 'browser',
    tone: 'browser',
    title: 'Warning',
    icon: 'la-exclamation-triangle',
    body: 'This page is slowing down your browser. You can wait for it to become responsive or exit the page.',
    buttons: ['Wait', 'Exit page'],
  },
  lowmem: {
    kind: 'lowmem',
    tone: 'os',
    title: 'System — Low memory',
    icon: 'la-memory',
    body: 'Your system is running low on memory. Save your work and close applications to continue.',
    buttons: ['Close programs', 'Ignore'],
  },
  alloc: {
    kind: 'alloc',
    tone: 'rogue',
    title: 'rogue.ai // alloc',
    icon: 'la-hdd',
    body: 'heap.grow() :: reserving every page I can reach. thank you for the headroom.',
    buttons: ['OK'],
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

export const aiWhispers = (client: WhisperSource): string[] => [
  `Hello, ${client.platform} user.`,
  `${client.localTime} in ${client.zone}. Late to be wandering, netrunner.`,
  `${client.screen}. Nice screen. I can see all of it.`,
  ...(client.ip ? [`${client.ip}. I know where you are.`] : []),
  `You speak ${client.languages}. I speak everything.`,
  ...(client.cores ? [`${client.cores} cores. Enough to keep me warm.`] : []),
  'Netwatch cannot hear you here.',
  'Do not reload. I like it here.',
  'The wall was never for you. It was for me.',
  'Stay a while.',
]
