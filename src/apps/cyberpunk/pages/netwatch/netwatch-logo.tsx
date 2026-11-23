import './netwatch-logo.sass'

import { NETWATCH } from '@cyberpunk/content/netwatch'
import { type CSSVars, cx } from '@cyberpunk/lib/cx'

type NetwatchLogoProps = {
  /** `live` breathes and glitches now and then; `corrupt` is torn and tinted Blackwall red. */
  tone?: 'live' | 'corrupt'
  className?: string
}

/** The Netwatch shield, drawn through the logo as a luminance mask so each state tints it. */
export const NetwatchLogo = ({ tone = 'live', className }: NetwatchLogoProps) => (
  <span
    className={cx('netwatch-logo', `netwatch-logo--${tone}`, className)}
    style={{ '--netwatch-logo': `url('${NETWATCH.logo}')` } as CSSVars}
    role="img"
    aria-label={`Netwatch, ${NETWATCH.motto}`}>
    <span
      className="netwatch-logo__layer netwatch-logo__layer--cyan"
      aria-hidden="true"
    />
    <span
      className="netwatch-logo__layer netwatch-logo__layer--red"
      aria-hidden="true"
    />
    <span
      className="netwatch-logo__layer netwatch-logo__layer--base"
      aria-hidden="true"
    />
  </span>
)
