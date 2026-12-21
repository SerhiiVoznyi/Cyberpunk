import { useCallback } from 'react'

import { cssVars } from '@/shared/dom/style'
import { randomBetween } from '@/shared/random/random'
import { WHISPERS } from '@cyberpunk/constants/netwatch'
import { aiWhispers } from '@cyberpunk/content/netwatch'

import type { Trace } from './intrusion'
import { useEphemeralStack } from './use-ephemeral-stack'

type Whisper = { id: number; text: string; x: number; y: number }

/** Windows the AI opens on the client's screen, built from what the trace gave away. */
export const Whispers = ({ trace }: { trace: Trace }) => {
  const make = useCallback(
    (id: number): Whisper => {
      const { client, ip } = trace
      const lines = aiWhispers({
        ip,
        platform: client.platform,
        zone: client.zone,
        localTime: client.localTime,
        screen: client.screen,
        languages: client.languages.join(', '),
        cores: client.cores,
      })
      return {
        id,
        text: lines[id % lines.length],
        x: randomBetween(...WHISPERS.x),
        y: randomBetween(...WHISPERS.y),
      }
    },
    [trace],
  )
  const open = useEphemeralStack({ ...WHISPERS, make })

  return (
    <div
      className="blackwall-lockdown__whispers"
      aria-hidden="true">
      {open.map((whisper) => (
        <div
          key={whisper.id}
          className="blackwall-lockdown__whisper"
          style={cssVars({ '--x': `${whisper.x}%`, '--y': `${whisper.y}%` })}>
          <span className="blackwall-lockdown__whisper-bar">
            <span>rogue.ai // msg_{String(whisper.id).padStart(WHISPERS.idWidth, '0')}</span>
            <span>✕</span>
          </span>
          <span className="blackwall-lockdown__whisper-text">{whisper.text}</span>
        </div>
      ))}
    </div>
  )
}
