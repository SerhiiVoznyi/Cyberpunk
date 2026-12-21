import './blackwall-lockdown.sass'

import { type PointerEvent, useEffect, useRef, useState } from 'react'

import { cssVars } from '@/shared/dom/style'
import { GlitchText, HazardRule } from '@cyberpunk/components'
import { LOCKDOWN } from '@cyberpunk/constants/netwatch'
import { LOCKDOWN_LOG } from '@cyberpunk/content/netwatch'
import { viewportOffset } from '@cyberpunk/lib/pointer'
import { useCalmMotion } from '@cyberpunk/lib/reader'

import { ClientDossier } from './client-dossier'
import { DeadChrome } from './dead-chrome'
import { Intrusion } from './intrusion'
import { LockdownBackdrop } from './lockdown-backdrop'
import { LockdownDialogs } from './lockdown-dialogs'
import { MemorySwarm } from './memory-swarm'
import { NetwatchAgent } from './netwatch-agent'
import { NetwatchLogo } from './netwatch-logo'
import { useClientTrace } from './use-client-trace'
import { useLockdownHang } from './use-lockdown-hang'
import { Whispers } from './whispers'

const coord = (value: number) => String(value).padStart(LOCKDOWN.coordsWidth, '0')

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
  useLockdownHang(rootRef, stage === 'captured' && !calm)

  useEffect(() => {
    if (calm) return
    const timer = window.setTimeout(() => setPhase('captured'), LOCKDOWN.intrusionMs)
    return () => window.clearTimeout(timer)
  }, [calm])

  useEffect(() => {
    if (stage === 'captured') headingRef.current?.focus()
  }, [stage])

  // The eye and the reticle follow the pointer through CSS variables, without re-rendering.
  const track = (event: PointerEvent<HTMLElement>) => {
    const root = rootRef.current
    if (!root || calm) return
    const offset = viewportOffset(event.clientX, event.clientY)
    root.style.setProperty('--px', `${event.clientX}px`)
    root.style.setProperty('--py', `${event.clientY}px`)
    root.style.setProperty('--ex', String(offset.x))
    root.style.setProperty('--ey', String(offset.y))
    root.dataset.tracking = ''
    if (coordsRef.current) {
      coordsRef.current.textContent = `X${coord(event.clientX)} Y${coord(event.clientY)}`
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
        <LockdownBackdrop />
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
                delay={LOCKDOWN.agentDelayMs}
              />
            </div>
            <div className="blackwall-lockdown__side">
              <ol
                className="blackwall-lockdown__log"
                aria-label="System log">
                {LOCKDOWN_LOG.map((line, index) => (
                  <li
                    key={line}
                    style={cssVars({ '--i': index })}>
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
