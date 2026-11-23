export type ClientRow = { label: string; value: string }

export const UNRESOLVED = 'UNRESOLVED'

type UserAgentData = {
  platform?: string
  mobile?: boolean
  brands?: { brand: string; version: string }[]
}

/** What the browser hands over without a prompt. */
export type ClientSnapshot = {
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

const agentData = () =>
  (navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData

const browserOf = () => {
  const brands = agentData()?.brands?.filter(
    (entry) => !/not.?a.?brand/i.test(entry.brand),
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
  return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`
}

const connectionOf = () => {
  const connection = (
    navigator as Navigator & {
      connection?: { effectiveType?: string; downlink?: number }
    }
  ).connection
  if (!connection?.effectiveType) return null
  const downlink = connection.downlink ? ` · ${connection.downlink} Mb/s` : ''
  return `${connection.effectiveType.toUpperCase()}${downlink}`
}

export const readClientSnapshot = (): ClientSnapshot => {
  const data = agentData()
  return {
    browser: browserOf(),
    userAgent: navigator.userAgent || UNRESOLVED,
    platform: data?.platform || navigator.platform || UNRESOLVED,
    mobile: data?.mobile ?? false,
    cores: navigator.hardwareConcurrency || null,
    memory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? null,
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
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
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
  address ??= fetch(`${import.meta.env.BASE_URL}api/client`, { cache: 'no-store' })
    .then((response) => (response.ok ? response.json() : null))
    .then((body: { ip?: unknown } | null) =>
      typeof body?.ip === 'string' && body.ip ? body.ip : UNRESOLVED,
    )
    .catch(() => UNRESOLVED)
  return address
}
