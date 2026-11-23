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
  logo: '/assets/art/netwatch-logo.webp',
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
