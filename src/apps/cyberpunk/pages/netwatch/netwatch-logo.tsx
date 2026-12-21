import './netwatch-logo.sass'

import { cssVars, cx } from '@/shared/dom/style'
import { NETWATCH } from '@cyberpunk/content/netwatch'

type NetwatchLogoProps = {
  /** `live` breathes and glitches now and then; `corrupt` is torn and tinted Blackwall red. */
  tone?: 'live' | 'corrupt'
  className?: string
}

/** The Netwatch shield, drawn through the logo as a luminance mask so each state tints it. */
export const NetwatchLogo = ({ tone = 'live', className }: NetwatchLogoProps) => (
  <span
    className={cx('netwatch-logo', `netwatch-logo--${tone}`, className)}
    style={cssVars({ '--netwatch-logo': `url('${NETWATCH.logo}')` })}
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
