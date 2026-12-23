import { useState } from 'react'

import { cssVars } from '@/shared/dom/style'
import { randomHex } from '@/shared/random/random'
import { GlitchText } from '@cyberpunk/components'
import { LOCKDOWN } from '@cyberpunk/constants/netwatch'
import { NETWATCH_COPY } from '@cyberpunk/content/netwatch'

import type { useClientTrace } from './use-client-trace'
import { useProgress } from './use-netwatch-fx'

export type Trace = ReturnType<typeof useClientTrace>

const hexRow = () =>
  Array.from({ length: LOCKDOWN.hex.groups }, () => randomHex(LOCKDOWN.hex.width)).join(' ')

/** The takeover: the thing behind the wall types its way into the client's display. */
export const Intrusion = ({ trace }: { trace: Trace }) => {
  const progress = useProgress(LOCKDOWN.intrusionMs - LOCKDOWN.progress.leadMs, {
    delay: LOCKDOWN.progress.delayMs,
  })
  const [hex] = useState(() => Array.from({ length: LOCKDOWN.hex.rows }, hexRow))
  const { client } = trace
  const lines = [
    `rogue.ai > handshake with ${client.platform} display adapter`,
    `rogue.ai > mapping ${client.screen} framebuffer`,
    `rogue.ai > injecting into viewport ${client.viewport}`,
    'netwatch.ice > countermeasure deployed',
    'netwatch.ice > countermeasure failed',
    'rogue.ai > overriding reader.shell',
    `rogue.ai > ${client.languages[0] ?? 'locale'} speaker acquired`,
    'rogue.ai > display captured',
  ]

  return (
    <div
      className="blackwall-lockdown__intrusion"
      aria-hidden="true">
      <span className="blackwall-lockdown__slices">
        {Array.from({ length: LOCKDOWN.slices }, (_, index) => (
          <span
            key={index}
            style={cssVars({ '--i': index })}
          />
        ))}
      </span>
      <pre className="blackwall-lockdown__hex">{hex.join('\n')}</pre>
      <div className="blackwall-lockdown__terminal">
        <p className="blackwall-lockdown__alert">
          <GlitchText text={NETWATCH_COPY.lockdown.breachAlert} />
        </p>
        <ol>
          {lines.map((line, index) => (
            <li
              key={line}
              style={cssVars({ '--i': index })}>
              {line}
            </li>
          ))}
        </ol>
        <div className="blackwall-lockdown__progress">
          <span>{NETWATCH_COPY.lockdown.takeover}</span>
          <span className="blackwall-lockdown__bar">
            <span style={cssVars({ '--p': `${progress}%` })} />
          </span>
          <span>{String(progress).padStart(LOCKDOWN.percentWidth, '0')}%</span>
        </div>
      </div>
      <span className="blackwall-lockdown__flash" />
    </div>
  )
}
