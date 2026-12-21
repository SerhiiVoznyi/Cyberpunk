import './memory-swarm.sass'

import { useEffect, useState } from 'react'

import { cssVars } from '@/shared/dom/style'
import { randomBetween } from '@/shared/random/random'
import { SWARM } from '@cyberpunk/constants/netwatch'

import { useEphemeralStack } from './use-ephemeral-stack'

type Allocation = { id: number; x: number; y: number; size: number; bytes: string }

const address = () =>
  `0x${(SWARM.address.base + Math.floor(Math.random() * SWARM.address.span)).toString(16)}`

type PerformanceWithMemory = Performance & { memory?: { jsHeapSizeLimit?: number } }

/** performance.memory is Chromium-only and flavor here; it falls back to an invented ceiling. */
const memoryCeiling = () => {
  const { memory }: PerformanceWithMemory = performance
  const limit = memory?.jsHeapSizeLimit
  const gib = limit ? limit / 1024 ** 3 : randomBetween(...SWARM.ceilingGiB)
  return Math.max(SWARM.minCeilingGiB, Number(gib.toFixed(1)))
}

const makeAllocation = (id: number): Allocation => ({
  id,
  x: randomBetween(...SWARM.x),
  y: randomBetween(...SWARM.y),
  size: randomBetween(...SWARM.size),
  bytes: address(),
})

// A simulated allocation run: a bounded grid "fills" and a gauge climbs so the client looks like
// it is being eaten alive. Nothing here actually grows unbounded, so no real device is harmed.
export const MemorySwarm = () => {
  const [filled, setFilled] = useState(0)
  const [ceiling] = useState(memoryCeiling)
  const [jitter, setJitter] = useState(0)
  // Allocation windows pop open faster and faster, each self-closing.
  const windows = useEphemeralStack({ ...SWARM.windows, make: makeAllocation })

  // The grid fills a few cells per tick, then holds full — allocation "pinned".
  useEffect(() => {
    const timer = window.setInterval(() => {
      setFilled((current) => Math.min(SWARM.cells, current + SWARM.cellsPerTick))
    }, SWARM.tickMs)
    return () => window.clearInterval(timer)
  }, [])

  // Once pinned, the gauge never settles: the readout thrashes in the last few percent.
  useEffect(() => {
    const timer = window.setInterval(() => setJitter((current) => current + 1), SWARM.jitterMs)
    return () => window.clearInterval(timer)
  }, [])

  const { gauge } = SWARM
  const ratio = filled / SWARM.cells
  const critical = ratio > SWARM.critical
  // Climb toward the ceiling, then thrash the last few percent forever — never a clean 100.
  const basePercent = Math.min(gauge.cap, Math.round((gauge.floor + ratio * gauge.span) * 100))
  const percent = critical
    ? Math.min(gauge.thrashMax, gauge.cap + (jitter % gauge.thrashSteps))
    : basePercent
  const used = Math.min(ceiling, Number((ceiling * (percent / 100)).toFixed(2)))

  return (
    <>
      <aside
        className="memory-swarm"
        data-critical={critical ? '' : undefined}
        aria-hidden="true">
        <header className="memory-swarm__head">
          <span>rogue.ai // heap allocator</span>
          <span className="memory-swarm__pct">{percent}%</span>
        </header>
        <div className="memory-swarm__gauge">
          <span
            className="memory-swarm__fill"
            style={cssVars({ '--p': `${percent}%` })}
          />
        </div>
        <p className="memory-swarm__readout">
          <span>{used.toFixed(2)} GiB</span>
          <span>/ {ceiling.toFixed(1)} GiB client</span>
        </p>
        <div className="memory-swarm__grid">
          {Array.from({ length: SWARM.cells }, (_, index) => (
            <span
              key={index}
              data-on={index < filled ? '' : undefined}
              style={cssVars({ '--i': index })}
            />
          ))}
        </div>
        <p className="memory-swarm__status">
          {critical ? 'ALLOCATION PINNED · swap exhausted' : 'ALLOCATING · do not reload'}
        </p>
      </aside>

      <div
        className="memory-swarm__field"
        aria-hidden="true">
        {windows.map((alloc) => (
          <span
            key={alloc.id}
            className="memory-swarm__alloc"
            style={cssVars({ '--x': `${alloc.x}%`, '--y': `${alloc.y}%`, '--s': alloc.size })}>
            malloc({alloc.bytes})
          </span>
        ))}
      </div>
    </>
  )
}
