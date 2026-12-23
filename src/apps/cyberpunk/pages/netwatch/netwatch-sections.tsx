import { CyanPill, GlitchText, HazardRule } from '@cyberpunk/components'
import { MAP_PATH } from '@cyberpunk/constants/routes'
import { NETWATCH, NETWATCH_COPY } from '@cyberpunk/content/netwatch'
import { useBlackwallGate, useCalmMotion } from '@cyberpunk/lib/reader'

import { ClientDossier } from './client-dossier'
import { NetwatchAgent } from './netwatch-agent'
import { NetwatchLogo } from './netwatch-logo'
import { useClientTrace } from './use-client-trace'

const TEXT = NETWATCH_COPY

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
            Netwatch // {TEXT.kicker}
          </p>
          <h1
            className="netwatch__title"
            tabIndex={-1}
            data-spread-heading="">
            <GlitchText text={TEXT.title[0]} /> <GlitchText text={TEXT.title[1]} />
          </h1>
          <p className="netwatch__motto">{NETWATCH.motto} · {TEXT.weSeeYou}</p>
        </div>
      </header>
      <HazardRule tone="red" />
      <p className="netwatch__detail">
        {TEXT.detail.before}
        <strong>{TEXT.detail.strong}</strong>
        {TEXT.detail.after}
      </p>
      <div className="netwatch__columns">
        <div className="netwatch__contact">
          <NetwatchAgent
            state="live"
            calm={calm}
          />
          <p className="netwatch__detail netwatch__detail--warn">
            {TEXT.warning}
          </p>
          <div className="netwatch__actions">
            <CyanPill
              to={MAP_PATH}
              icon="la-map-marked-alt"
              tone="yellow">
              {TEXT.returnToMap}
            </CyanPill>
            <CyanPill
              onClick={engage}
              icon="la-skull"
              className="netwatch__proceed">
              {TEXT.proceed}
            </CyanPill>
          </div>
        </div>
        <div className="netwatch__trace">
          <p className="netwatch__trace-head">
            <span>
              {TEXT.clientTrace} // {trace.id}
            </span>
            <span className="netwatch__trace-live">{TEXT.recording}</span>
          </p>
          <ClientDossier rows={trace.rows} />
        </div>
      </div>
    </>
  )
}
