import './blackwall-lockdown.sass'

import { type PointerEvent, useEffect, useRef, useState } from 'react'

import { GlitchText, HazardRule } from '@cyberpunk/components'
import { aiWhispers } from '@cyberpunk/content/netwatch'
import { type CSSVars } from '@cyberpunk/lib/cx'

import { ClientDossier } from './client-dossier'
import { LockdownDialogs } from './lockdown-dialogs'
import { MemorySwarm } from './memory-swarm'
import { NetwatchAgent } from './netwatch-agent'
import { NetwatchLogo } from './netwatch-logo'
import { useClientTrace } from './use-client-trace'
import { useCalmMotion, useProgress } from './use-netwatch-fx'

const INTRUSION_MS = 4200
const WHISPER_EVERY_MS = 2600
const WHISPER_LIFE_MS = 5400
const WHISPER_MAX = 3

const LOG = [
  'netwatch.ice :: perimeter breach detected',
  'blackwall.protocol :: engaged',
  'router :: node severed',
  'reader.shell :: unreachable',
  'uplink :: handshake refused · retry blocked',
  'rogue.ai :: display captured',
  'session :: quarantined',
] as const

const CHROME = ['MAP', 'PROFILE', 'EXPERIENCE', 'ARCHIVE', 'CONTACT'] as const
const GLYPHS = '0123456789ABCDEFｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ#$%&*<>/\\'

type Trace = ReturnType<typeof useClientTrace>

const pick = (length: number) =>
  Array.from({ length }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('')

const hexRow = () =>
  Array.from({ length: 8 }, () =>
    Math.floor(Math.random() * 0xffff)
      .toString(16)
      .toUpperCase()
      .padStart(4, '0'),
  ).join(' ')

const between = (min: number, max: number) => min + Math.random() * (max - min)

/** Falling glyph columns, glitch blocks, the scan band and the tears. Decorative and static in calm mode. */
const Backdrop = () => {
  const [rain] = useState(() =>
    Array.from({ length: 30 }, (_, index) => ({
      text: pick(28),
      x: (index / 30) * 100 + between(-1, 1),
      duration: between(4, 11),
      delay: -between(0, 11),
      size: between(0.6, 1),
    })),
  )
  const [blocks] = useState(() =>
    Array.from({ length: 14 }, () => ({
      x: between(0, 92),
      y: between(0, 92),
      w: between(3, 18),
      h: between(0.6, 4),
      delay: -between(0, 6),
      duration: between(2.4, 6),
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
            style={
              {
                '--x': `${column.x}%`,
                '--d': `${column.duration}s`,
                '--delay': `${column.delay}s`,
                '--s': column.size,
              } as CSSVars
            }>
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
            style={
              {
                '--x': `${block.x}%`,
                '--y': `${block.y}%`,
                '--w': `${block.w}%`,
                '--h': `${block.h}%`,
                '--delay': `${block.delay}s`,
                '--d': `${block.duration}s`,
              } as CSSVars
            }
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

/** The reader's chrome, dead: labels flicker and slip, nothing answers. */
const DeadChrome = () => (
  <>
    <div
      className="blackwall-lockdown__chrome"
      aria-hidden="true">
      <span className="blackwall-lockdown__brand">S·V // ARTB██K</span>
      <span className="blackwall-lockdown__links">
        {CHROME.map((label, index) => (
          <span
            key={label}
            style={{ '--i': index } as CSSVars}>
            {label}
          </span>
        ))}
      </span>
      <span className="blackwall-lockdown__status">NO CARRIER</span>
    </div>
    <div
      className="blackwall-lockdown__chrome blackwall-lockdown__chrome--bottom"
      aria-hidden="true">
      <span>// ████ LOST</span>
      <span className="blackwall-lockdown__links">
        <span style={{ '--i': 1 } as CSSVars}>SPREAD -- OF ██</span>
        <span style={{ '--i': 3 } as CSSVars}>◄◄ ▌▌ ►►</span>
      </span>
    </div>
  </>
)

/** The takeover: the thing behind the wall types its way into the client's display. */
const Intrusion = ({ trace }: { trace: Trace }) => {
  const progress = useProgress(INTRUSION_MS - 900, { delay: 300 })
  const [hex] = useState(() => Array.from({ length: 26 }, hexRow))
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
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            style={{ '--i': index } as CSSVars}
          />
        ))}
      </span>
      <pre className="blackwall-lockdown__hex">{hex.join('\n')}</pre>
      <div className="blackwall-lockdown__terminal">
        <p className="blackwall-lockdown__alert">
          <GlitchText text="!! Blackwall breach !!" />
        </p>
        <ol>
          {lines.map((line, index) => (
            <li
              key={line}
              style={{ '--i': index } as CSSVars}>
              {line}
            </li>
          ))}
        </ol>
        <div className="blackwall-lockdown__progress">
          <span>Client display takeover</span>
          <span className="blackwall-lockdown__bar">
            <span style={{ '--p': `${progress}%` } as CSSVars} />
          </span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
      <span className="blackwall-lockdown__flash" />
    </div>
  )
}

type Whisper = { id: number; text: string; x: number; y: number }

/** Windows the AI opens on the client's screen, built from what the trace gave away. */
const Whispers = ({ trace }: { trace: Trace }) => {
  const [open, setOpen] = useState<Whisper[]>([])
  const source = useRef(trace)

  useEffect(() => {
    source.current = trace
  }, [trace])

  useEffect(() => {
    let next = 0
    const timers = new Set<number>()
    const spawn = () => {
      const { client, ip } = source.current
      const lines = aiWhispers({
        ip,
        platform: client.platform,
        zone: client.zone,
        localTime: client.localTime,
        screen: client.screen,
        languages: client.languages.join(', '),
        cores: client.cores,
      })
      const whisper = {
        id: next,
        text: lines[next % lines.length],
        x: between(3, 68),
        y: between(10, 78),
      }
      next += 1
      setOpen((current) => [...current, whisper].slice(-WHISPER_MAX))
      const close = window.setTimeout(() => {
        setOpen((current) => current.filter((entry) => entry.id !== whisper.id))
        timers.delete(close)
      }, WHISPER_LIFE_MS)
      timers.add(close)
    }
    const first = window.setTimeout(spawn, 1400)
    const every = window.setInterval(spawn, WHISPER_EVERY_MS)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(every)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return (
    <div
      className="blackwall-lockdown__whispers"
      aria-hidden="true">
      {open.map((whisper) => (
        <div
          key={whisper.id}
          className="blackwall-lockdown__whisper"
          style={{ '--x': `${whisper.x}%`, '--y': `${whisper.y}%` } as CSSVars}>
          <span className="blackwall-lockdown__whisper-bar">
            <span>rogue.ai // msg_{String(whisper.id).padStart(3, '0')}</span>
            <span>✕</span>
          </span>
          <span className="blackwall-lockdown__whisper-text">{whisper.text}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * What the Netwatch route becomes after Proceed: nothing on it is clickable, and only clearing the
 * site's stored data brings the warning back. The rest of the site stays reachable.
 */
export const BlackwallLockdown = () => {
  const calm = useCalmMotion()
  const trace = useClientTrace()
  const [phase, setPhase] = useState<'intrusion' | 'captured'>('intrusion')
  const stage = calm ? 'captured' : phase
  const rootRef = useRef<HTMLElement>(null)
  const coordsRef = useRef<HTMLSpanElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (calm) return
    const timer = window.setTimeout(() => setPhase('captured'), INTRUSION_MS)
    return () => window.clearTimeout(timer)
  }, [calm])

  useEffect(() => {
    if (stage === 'captured') headingRef.current?.focus()
  }, [stage])

  // Once captured, the stage periodically "hangs": a beat of frozen, skewed jank, then a lurch.
  // It only toggles a data attribute; CSS does the rest, so it never actually blocks the thread.
  useEffect(() => {
    if (stage !== 'captured' || calm) return
    const root = rootRef.current
    if (!root) return
    let release = 0
    const hang = window.setInterval(() => {
      root.dataset.hang = ''
      release = window.setTimeout(() => delete root.dataset.hang, 620)
    }, 5200)
    return () => {
      window.clearInterval(hang)
      window.clearTimeout(release)
      delete root.dataset.hang
    }
  }, [stage, calm])

  // The eye and the reticle follow the pointer through CSS variables, without re-rendering.
  const track = (event: PointerEvent<HTMLElement>) => {
    const root = rootRef.current
    if (!root || calm) return
    const { innerWidth: width, innerHeight: height } = window
    root.style.setProperty('--px', `${event.clientX}px`)
    root.style.setProperty('--py', `${event.clientY}px`)
    root.style.setProperty('--ex', String((event.clientX / width) * 2 - 1))
    root.style.setProperty('--ey', String((event.clientY / height) * 2 - 1))
    root.dataset.tracking = ''
    if (coordsRef.current) {
      coordsRef.current.textContent = `X${String(event.clientX).padStart(4, '0')} Y${String(event.clientY).padStart(4, '0')}`
    }
  }

  return (
    <main
      ref={rootRef}
      className="blackwall-lockdown"
      data-stage={stage}
      data-calm={calm ? '' : undefined}
      aria-labelledby="blackwall-lockdown-title"
      onPointerMove={track}>
      <title>Connection severed — Blackwall</title>
      <div className="blackwall-lockdown__stage">
        <Backdrop />
        <DeadChrome />

        {stage === 'captured' && (
          <section className="blackwall-lockdown__panel">
            <div className="blackwall-lockdown__main">
              <header className="blackwall-lockdown__head">
                <NetwatchLogo
                  tone="corrupt"
                  className="blackwall-lockdown__logo"
                />
                <div>
                  <p className="blackwall-lockdown__kicker">
                    Netwatch // ICE failure · Blackwall protocol
                  </p>
                  <h1
                    ref={headingRef}
                    id="blackwall-lockdown-title"
                    className="blackwall-lockdown__title"
                    tabIndex={-1}>
                    <GlitchText text="Connection" /> <GlitchText text="severed" />
                  </h1>
                </div>
              </header>
              <HazardRule tone="red" />
              <p className="blackwall-lockdown__lead">
                You crossed the wall. Netwatch sealed this node behind the Blackwall, and
                something on the other side took your screen. This node is lost for good.
              </p>
              <p className="blackwall-lockdown__escape">
                <i
                  className="las la-exclamation-triangle"
                  aria-hidden="true"
                />
                <span>
                  Go back to leave this node. Only{' '}
                  <strong>clearing this site&apos;s application data</strong> in your
                  browser settings will reopen it.
                </span>
              </p>
              <NetwatchAgent
                state="lost"
                calm={calm}
                delay={1600}
              />
            </div>
            <div className="blackwall-lockdown__side">
              <ol
                className="blackwall-lockdown__log"
                aria-label="System log">
                {LOG.map((line, index) => (
                  <li
                    key={line}
                    style={{ '--i': index } as CSSVars}>
                    {line}
                  </li>
                ))}
              </ol>
              <p className="blackwall-lockdown__trace-head">Trace // {trace.id}</p>
              <ClientDossier rows={trace.rows} />
            </div>
          </section>
        )}
      </div>

      {stage === 'intrusion' && <Intrusion trace={trace} />}
      {stage === 'captured' && !calm && <MemorySwarm />}
      {stage === 'captured' && !calm && <Whispers trace={trace} />}
      {stage === 'captured' && !calm && <LockdownDialogs />}
      {!calm && (
        <span
          className="blackwall-lockdown__reticle"
          aria-hidden="true">
          <span className="blackwall-lockdown__reticle-label">
            Target lock // {trace.ip ?? 'tracing'}
            <span ref={coordsRef} />
          </span>
        </span>
      )}
    </main>
  )
}
