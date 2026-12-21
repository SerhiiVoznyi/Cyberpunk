import { CyanPill, GlitchText, HazardRule } from '@cyberpunk/components'
import { MAP_PATH } from '@cyberpunk/constants/routes'
import { NETWATCH } from '@cyberpunk/content/netwatch'
import { useBlackwallGate, useCalmMotion } from '@cyberpunk/lib/reader'

import { ClientDossier } from './client-dossier'
import { NetwatchAgent } from './netwatch-agent'
import { NetwatchLogo } from './netwatch-logo'
import { useClientTrace } from './use-client-trace'

/** Surveillance furniture behind the warning: the shield watermark and a radar sweep. Decorative. */
export const NetwatchSurveillance = () => (
  <div
    className="netwatch__surveil"
    aria-hidden="true">
    <span className="netwatch__grid-lines" />
    <span className="netwatch__radar" />
    <NetwatchLogo className="netwatch__watermark" />
  </div>
)

/** The warning: Netwatch on the line, what it logged about the client, and the two ways out. */
export const NetwatchWarning = () => {
  const { engage } = useBlackwallGate()
  const trace = useClientTrace()
  const calm = useCalmMotion()

  return (
    <>
      <header className="netwatch__head">
        <NetwatchLogo className="netwatch__logo" />
        <div className="netwatch__heading">
          <p className="spread-kicker spread-kicker--red">
            Netwatch // protected zone · access attempt logged
          </p>
          <h1
            className="netwatch__title"
            tabIndex={-1}
            data-spread-heading="">
            <GlitchText text="Secure" /> <GlitchText text="zone" />
          </h1>
          <p className="netwatch__motto">{NETWATCH.motto} · we see you</p>
        </div>
      </header>
      <HazardRule tone="red" />
      <p className="netwatch__detail">
        You are attempting to bridge a <strong>Netwatch secure zone</strong>. This sector
        borders the Blackwall. Your connection has been fingerprinted and the trace below
        has been filed with NetSec.
      </p>
      <div className="netwatch__columns">
        <div className="netwatch__contact">
          <NetwatchAgent
            state="live"
            calm={calm}
          />
          <p className="netwatch__detail netwatch__detail--warn">
            Proceeding breaches the wall. Netwatch will not be able to pull you back.
          </p>
          <div className="netwatch__actions">
            <CyanPill
              to={MAP_PATH}
              icon="la-map-marked-alt"
              tone="yellow">
              Return to map
            </CyanPill>
            <CyanPill
              onClick={engage}
              icon="la-skull"
              className="netwatch__proceed">
              Proceed
            </CyanPill>
          </div>
        </div>
        <div className="netwatch__trace">
          <p className="netwatch__trace-head">
            <span>Client trace // {trace.id}</span>
            <span className="netwatch__trace-live">Recording</span>
          </p>
          <ClientDossier rows={trace.rows} />
        </div>
      </div>
    </>
  )
}
