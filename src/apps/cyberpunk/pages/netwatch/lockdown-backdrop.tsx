import { useState } from 'react'

import { cssVars } from '@/shared/dom/style'
import { randomBetween } from '@/shared/random/random'
import { LOCKDOWN } from '@cyberpunk/constants/netwatch'
import { RAIN_GLYPHS } from '@cyberpunk/content/netwatch'

const glyphs = (length: number) =>
  Array.from(
    { length },
    () => RAIN_GLYPHS[Math.floor(Math.random() * RAIN_GLYPHS.length)],
  ).join('')

/** Falling glyph columns, glitch blocks, the scan band and the tears. Decorative and static in calm mode. */
export const LockdownBackdrop = () => {
  const { rain: r, blocks: b } = LOCKDOWN
  const [rain] = useState(() =>
    Array.from({ length: r.columns }, (_, index) => ({
      text: glyphs(r.glyphs),
      x: (index / r.columns) * 100 + randomBetween(-r.jitter, r.jitter),
      duration: randomBetween(...r.durationSeconds),
      delay: -randomBetween(0, r.durationSeconds[1]),
      size: randomBetween(...r.size),
    })),
  )
  const [blocks] = useState(() =>
    Array.from({ length: b.count }, () => ({
      x: randomBetween(...b.x),
      y: randomBetween(...b.y),
      w: randomBetween(...b.width),
      h: randomBetween(...b.height),
      delay: -randomBetween(0, b.delaySeconds),
      duration: randomBetween(...b.durationSeconds),
    })),
  )

  return (
    <div
      className="blackwall-lockdown__fx"
      aria-hidden="true">
      <span className="blackwall-lockdown__streams" />
      <span className="blackwall-lockdown__rain">
        {rain.map((column, index) => (
          <span
            key={index}
            style={cssVars({
              '--x': `${column.x}%`,
              '--d': `${column.duration}s`,
              '--delay': `${column.delay}s`,
              '--s': column.size,
            })}>
            {column.text}
          </span>
        ))}
      </span>
      <span className="blackwall-lockdown__eye">
        <span className="blackwall-lockdown__ring blackwall-lockdown__ring--outer" />
        <span className="blackwall-lockdown__ring blackwall-lockdown__ring--mid" />
        <span className="blackwall-lockdown__ring blackwall-lockdown__ring--inner" />
        <span className="blackwall-lockdown__pupil" />
      </span>
      <span className="blackwall-lockdown__blocks">
        {blocks.map((block, index) => (
          <span
            key={index}
            style={cssVars({
              '--x': `${block.x}%`,
              '--y': `${block.y}%`,
              '--w': `${block.w}%`,
              '--h': `${block.h}%`,
              '--delay': `${block.delay}s`,
              '--d': `${block.duration}s`,
            })}
          />
        ))}
      </span>
      <span className="blackwall-lockdown__scan" />
      <span className="blackwall-lockdown__tear" />
      <span className="blackwall-lockdown__tear blackwall-lockdown__tear--late" />
      <span className="blackwall-lockdown__noise" />
      <span className="blackwall-lockdown__vignette" />
    </div>
  )
}
