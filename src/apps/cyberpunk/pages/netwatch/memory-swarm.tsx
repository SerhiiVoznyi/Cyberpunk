import './memory-swarm.sass'

import { useEffect, useRef, useState } from 'react'

import { type CSSVars } from '@cyberpunk/lib/cx'

// A simulated allocation run: a bounded grid "fills" and a gauge climbs so the client looks like
// it is being eaten alive. Nothing here actually grows unbounded, so no real device is harmed.
const GRID_CELLS = 120
const SPAWN_EVERY_MS = 95
const CELLS_PER_TICK = 3
const WINDOW_MAX = 16
const WINDOW_EVERY_MS = 300
const WINDOW_LIFE_MS = 3800
const JITTER_MS = 140

type Allocation = { id: number; x: number; y: number; size: number; bytes: string }

const bytes = () =>
  `0x${(0x40000000 + Math.floor(Math.random() * 0xbfffffff)).toString(16)}`
const between = (min: number, max: number) => min + Math.random() * (max - min)

/** performance.memory is Chromium-only and flavor here; it falls back to an invented ceiling. */
const memoryCeiling = () => {
  const limit = (performance as Performance & { memory?: { jsHeapSizeLimit?: number } })
    .memory?.jsHeapSizeLimit
  const gib = limit ? limit / 1024 ** 3 : between(3.6, 7.8)
  return Math.max(2, Number(gib.toFixed(1)))
}

export const MemorySwarm = () => {
  const [filled, setFilled] = useState(0)
  const [windows, setWindows] = useState<Allocation[]>([])
  const [ceiling] = useState(memoryCeiling)
  const [jitter, setJitter] = useState(0)
  const nextId = useRef(0)

  // The grid fills a few cells per tick, accelerating, then holds full — allocation "pinned".
  useEffect(() => {
    const timer = window.setInterval(() => {
      setFilled((current) => Math.min(GRID_CELLS, current + CELLS_PER_TICK))
    }, SPAWN_EVERY_MS)
    return () => window.clearInterval(timer)
  }, [])

  // Once pinned, the gauge never settles: the readout thrashes in the last few percent.
  useEffect(() => {
    const timer = window.setInterval(() => setJitter((current) => current + 1), JITTER_MS)
    return () => window.clearInterval(timer)
  }, [])

  // Allocation windows pop open faster and faster, each self-closing, capped at WINDOW_MAX on screen.
  useEffect(() => {
    const timers = new Set<number>()
    const spawn = () => {
      const id = nextId.current++
      const alloc: Allocation = {
        id,
        x: between(2, 72),
        y: between(8, 76),
        size: between(0.82, 1.18),
        bytes: bytes(),
      }
      setWindows((current) => [...current, alloc].slice(-WINDOW_MAX))
      const close = window.setTimeout(() => {
        setWindows((current) => current.filter((entry) => entry.id !== id))
        timers.delete(close)
      }, WINDOW_LIFE_MS)
      timers.add(close)
    }
    const first = window.setTimeout(spawn, 900)
    const every = window.setInterval(spawn, WINDOW_EVERY_MS)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(every)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const ratio = filled / GRID_CELLS
  const critical = ratio > 0.88
  // Climb toward the ceiling, then thrash the last few percent forever — never a clean 100.
  const basePercent = Math.min(97, Math.round((0.12 + ratio * 0.87) * 100))
  const percent = critical ? Math.min(99, 97 + (jitter % 4)) : basePercent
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
            style={{ '--p': `${percent}%` } as CSSVars}
          />
        </div>
        <p className="memory-swarm__readout">
          <span>{used.toFixed(2)} GiB</span>
          <span>/ {ceiling.toFixed(1)} GiB client</span>
        </p>
        <div className="memory-swarm__grid">
          {Array.from({ length: GRID_CELLS }, (_, index) => (
            <span
              key={index}
              data-on={index < filled ? '' : undefined}
              style={{ '--i': index } as CSSVars}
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
            style={
              {
                '--x': `${alloc.x}%`,
                '--y': `${alloc.y}%`,
                '--s': alloc.size,
              } as CSSVars
            }>
            malloc({alloc.bytes})
          </span>
        ))}
      </div>
    </>
  )
}
