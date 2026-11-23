import { useEffect, useState } from 'react'

import {
  type ClientRow,
  clientRows,
  fetchClientAddress,
  readClientSnapshot,
  UNRESOLVED,
} from '@cyberpunk/services'

const TRACING = 'Tracing…'

const traceId = () =>
  `NW-${Array.from(crypto.getRandomValues(new Uint8Array(4)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  )
    .join('')
    .toUpperCase()}`

/** Everything this browser gives away, read once on mount; the address arrives later. */
export const useClientTrace = () => {
  const [opened] = useState(() => ({
    id: traceId(),
    at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    client: readClientSnapshot(),
  }))
  const [ip, setIp] = useState<string | null>(null)

  useEffect(() => {
    let live = true
    void fetchClientAddress().then((address) => {
      if (live) setIp(address)
    })
    return () => {
      live = false
    }
  }, [])

  const rows: ClientRow[] = [
    { label: 'Trace', value: opened.id },
    { label: 'Logged', value: `${opened.at} UTC` },
    { label: 'IP address', value: ip ?? TRACING },
    ...clientRows(opened.client),
  ]
  return { ...opened, ip: ip === UNRESOLVED ? null : ip, rows }
}
