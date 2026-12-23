import './netwatch-agent.sass'

import { VisuallyHidden } from '@mantine/core'

import { cx } from '@/shared/dom/style'
import { AGENT_DELAY_MS, TYPING_MS } from '@cyberpunk/constants/netwatch'
import { NETWATCH_AGENT, NETWATCH_COPY } from '@cyberpunk/content/netwatch'

import { NetwatchLogo } from './netwatch-logo'
import { useTyped } from './use-netwatch-fx'

/** The dossier's row labels; `NETWATCH_AGENT` overrides the same keys with the agent's own values. */
const LABELS = NETWATCH_COPY.agent

type NetwatchAgentProps = {
  /** `live` is on the line and warning you; `lost` is the last transmission before the wall closed. */
  state: 'live' | 'lost'
  calm: boolean
  /** When the message starts typing, so it can wait for an entrance to finish. */
  delay?: number
  className?: string
}

/** The Netwatch agent who answers the trap, as an incoming transmission. */
export const NetwatchAgent = ({
  state,
  calm,
  delay = AGENT_DELAY_MS,
  className,
}: NetwatchAgentProps) => {
  const message = state === 'live' ? NETWATCH_AGENT.warning : NETWATCH_AGENT.farewell
  const shown = useTyped(message, { speed: TYPING_MS.agent, delay, calm })

  return (
    <section
      className={cx('netwatch-agent', `netwatch-agent--${state}`, className)}
      aria-label={NETWATCH_AGENT.label}>
      <header className="netwatch-agent__head">
        <span className="netwatch-agent__channel">
          <span
            className="netwatch-agent__dot"
            aria-hidden="true"
          />
          {state === 'live' ? NETWATCH_AGENT.incoming : NETWATCH_AGENT.last}
        </span>
        <span aria-hidden="true">{NETWATCH_AGENT.encrypted} // AES-Ω</span>
      </header>

      <div className="netwatch-agent__body">
        <div
          className="netwatch-agent__portrait"
          aria-hidden="true">
          <NetwatchLogo
            tone={state === 'live' ? 'live' : 'corrupt'}
            className="netwatch-agent__shield"
          />
          <span className="netwatch-agent__scan" />
        </div>
        <div className="netwatch-agent__id">
          <h2 className="netwatch-agent__name">{NETWATCH_AGENT.name}</h2>
          <dl>
            <div>
              <dt>{LABELS.badge}</dt>
              <dd>{NETWATCH_AGENT.badge}</dd>
            </div>
            <div>
              <dt>{LABELS.division}</dt>
              <dd>{NETWATCH_AGENT.division}</dd>
            </div>
            <div>
              <dt>{LABELS.clearance}</dt>
              <dd>{NETWATCH_AGENT.clearance}</dd>
            </div>
            <div>
              <dt>{LABELS.station}</dt>
              <dd>{NETWATCH_AGENT.stationValue}</dd>
            </div>
          </dl>
          <p className="netwatch-agent__status">
            {state === 'live' ? NETWATCH_AGENT.live : NETWATCH_AGENT.lost}
          </p>
        </div>
      </div>

      <blockquote className="netwatch-agent__message">
        <VisuallyHidden>{message}</VisuallyHidden>
        <span aria-hidden="true">
          {shown}
          <span className="netwatch-agent__caret" />
        </span>
      </blockquote>
    </section>
  )
}
