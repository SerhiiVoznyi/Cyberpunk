import { REDUCED_MOTION_QUERY } from '@/shared/constants/media'
import { CLIENT_ADDRESS_API } from '@cyberpunk/constants/routes'
import { pad2 } from '@cyberpunk/services'

export type ClientRow = { label: string; value: string }

export const UNRESOLVED = 'UNRESOLVED'

/** Browser hints outside the standard Navigator type; each may be missing. */
type NavigatorHints = Navigator & {
  userAgentData?: {
    platform?: string
    mobile?: boolean
    brands?: { brand: string; version: string }[]
  }
  connection?: { effectiveType?: string; downlink?: number }
  deviceMemory?: number
}

const hints = (): NavigatorHints => navigator

/** Placeholder brands Chromium adds to defeat sniffing. */
const PLACEHOLDER_BRAND = /not.?a.?brand/i

/** What the browser hands over without a prompt. */
type ClientSnapshot = {
  browser: string | null
  userAgent: string
  platform: string
  mobile: boolean
  cores: number | null
  memory: number | null
  languages: string[]
  zone: string
  offset: string
  localTime: string
  screen: string
  dpr: number
  viewport: string
  online: boolean
  connection: string | null
  reducedMotion: boolean
  referrer: string
}

const browserOf = () => {
  const brands = hints().userAgentData?.brands?.filter(
    (entry) => !PLACEHOLDER_BRAND.test(entry.brand),
  )
  return brands?.length
    ? brands.map((entry) => `${entry.brand} ${entry.version}`).join(' · ')
    : null
}

const offsetOf = () => {
  const offset = -new Date().getTimezoneOffset()
  const sign = offset >= 0 ? '+' : '-'
  const hours = Math.floor(Math.abs(offset) / 60)
  const minutes = Math.abs(offset) % 60
  return `UTC${sign}${hours}${minutes ? `:${pad2(minutes)}` : ''}`
}

const connectionOf = () => {
  const { connection } = hints()
  if (!connection?.effectiveType) return null
  const downlink = connection.downlink ? ` · ${connection.downlink} Mb/s` : ''
  return `${connection.effectiveType.toUpperCase()}${downlink}`
}

export const readClientSnapshot = (): ClientSnapshot => {
  const data = hints().userAgentData
  return {
    browser: browserOf(),
    userAgent: navigator.userAgent || UNRESOLVED,
    platform: data?.platform || navigator.platform || UNRESOLVED,
    mobile: data?.mobile ?? false,
    cores: navigator.hardwareConcurrency || null,
    memory: hints().deviceMemory ?? null,
    languages: navigator.languages?.length
      ? [...navigator.languages]
      : [navigator.language],
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone || UNRESOLVED,
    offset: offsetOf(),
    localTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    screen: `${screen.width}×${screen.height}`,
    dpr: Number(window.devicePixelRatio.toFixed(2)),
    viewport: `${window.innerWidth}×${window.innerHeight}`,
    online: navigator.onLine,
    connection: connectionOf(),
    reducedMotion: window.matchMedia(REDUCED_MOTION_QUERY).matches,
    referrer: document.referrer || 'Direct',
  }
}

/** The snapshot as label and value rows for a readout. */
export const clientRows = (client: ClientSnapshot): ClientRow[] => {
  const hardware = [
    client.cores && `${client.cores} cores`,
    client.memory && `${client.memory} GB RAM`,
  ].filter(Boolean)
  return [
    ...(client.browser ? [{ label: 'Browser', value: client.browser }] : []),
    { label: 'User agent', value: client.userAgent },
    {
      label: 'Platform',
      value: client.mobile ? `${client.platform} · mobile` : client.platform,
    },
    { label: 'Hardware', value: hardware.length ? hardware.join(' · ') : UNRESOLVED },
    { label: 'Languages', value: client.languages.join(' · ') },
    { label: 'Time zone', value: `${client.zone} · ${client.offset}` },
    { label: 'Screen', value: `${client.screen} · DPR ${client.dpr}` },
    { label: 'Viewport', value: client.viewport },
    {
      label: 'Uplink',
      value: [client.online ? 'Online' : 'Offline', client.connection]
        .filter(Boolean)
        .join(' · '),
    },
    { label: 'Motion', value: client.reducedMotion ? 'Reduced' : 'Full' },
    { label: 'Referrer', value: client.referrer },
  ]
}

let address: Promise<string> | null = null

/** The address the server saw this request come from; one lookup per page load. */
export const fetchClientAddress = (): Promise<string> => {
  address ??= fetch(`${import.meta.env.BASE_URL}${CLIENT_ADDRESS_API}`, { cache: 'no-store' })
    .then((response) => (response.ok ? response.json() : null))
    .then((body: { ip?: unknown } | null) =>
      typeof body?.ip === 'string' && body.ip ? body.ip : UNRESOLVED,
    )
    .catch(() => UNRESOLVED)
  return address
}
