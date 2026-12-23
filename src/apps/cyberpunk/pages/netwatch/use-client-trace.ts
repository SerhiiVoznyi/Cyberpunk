import { useEffect, useState } from 'react'

import { TRACE_ID } from '@cyberpunk/constants/netwatch'
import { NETWATCH_COPY } from '@cyberpunk/content/netwatch'

import {
  type ClientRow,
  clientRows,
  fetchClientAddress,
  readClientSnapshot,
  UNRESOLVED,
} from './client-info'

const TEXT = NETWATCH_COPY.client

const traceId = () =>
  `${TRACE_ID.prefix}${Array.from(crypto.getRandomValues(new Uint8Array(TRACE_ID.bytes)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  )
    .join('')
    .toUpperCase()}`

/** `2026-12-21 14:50:34`: an ISO timestamp to the second, as a log line shows it. */
const logTime = (date: Date) => date.toISOString().replace('T', ' ').slice(0, 19)

/** Everything this browser gives away, read once on mount; the address arrives later. */
export const useClientTrace = () => {
  const [opened] = useState(() => ({
    id: traceId(),
    at: logTime(new Date()),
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
    { label: TEXT.trace, value: opened.id },
    { label: TEXT.logged, value: `${opened.at} UTC` },
    { label: TEXT.address, value: ip ?? TEXT.tracing, live: true },
    ...clientRows(opened.client),
  ]
  return { ...opened, ip: ip === UNRESOLVED ? null : ip, rows }
}
