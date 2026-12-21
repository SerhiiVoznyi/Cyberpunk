import { Link } from 'react-router-dom'

import { cssVars, cx } from '@/shared/dom/style'
import { ResetStatus } from '@cyberpunk/components'
import { perkIconUrl } from '@cyberpunk/constants/assets'
import { CHROME } from '@cyberpunk/content/chrome'
import type { PerkIcon } from '@cyberpunk/content/perks'
import { BOARD_COPY } from '@cyberpunk/content/site-map'
import type { useResetVisits, useVisits } from '@cyberpunk/lib/reader'
import { formatCompactCount } from '@cyberpunk/services'

import type { MapStop } from './map-layout'
import { levelOf } from './perk-graph'
import { perkSlot } from './perk-slot'

export const PerkArt = ({ icon }: { icon: PerkIcon }) => (
  <span
    className="skill-tree__art"
    style={cssVars({ '--perk-icon': perkIconUrl(icon) })}
  />
)

type PerkProps = {
  stop: MapStop
  visits: ReturnType<typeof useVisits>
  /** The root perk is where the reader already is, so it starts over instead of navigating. */
  reset?: ReturnType<typeof useResetVisits>
  /** The stop's route is behind a breach gate the reader has not cracked yet. */
  iced: boolean
  active: boolean
  linked: boolean
  onAim: () => void
  onRelease: () => void
}

/** One stop of the website map as a perk tile, with its level and its tooltip. */
export const Perk = ({
  stop,
  visits,
  reset,
  iced,
  active,
  linked,
  onAim,
  onRelease,
}: PerkProps) => {
  const level = levelOf(stop, visits)
  const here = stop.kind === 'root'
  const unlocked = here || visits.visited.has(stop.id)
  const aimHandlers = {
    onPointerEnter: onAim,
    onPointerLeave: onRelease,
    onFocus: onAim,
    onBlur: onRelease,
  }

  const content = (
    <>
      <span
        className="skill-tree__readout"
        aria-hidden="true">
        <span className="skill-tree__code">{stop.code}</span>
        <span
          className={cx(
            'skill-tree__level',
            level.points === 0 && 'skill-tree__level--empty',
            level.points === level.max && 'skill-tree__level--full',
          )}>
          {formatCompactCount(level.points)}/{formatCompactCount(level.max)}
        </span>
      </span>
      <span
        className="skill-tree__face"
        aria-hidden="true">
        <PerkArt icon={iced ? 'locked' : stop.icon} />
      </span>
      <span className="skill-tree__name">{stop.spread.label}</span>
      <span className="skill-tree__tip">
        <span
          className="skill-tree__tip-head"
          aria-hidden="true">
          <span className="skill-tree__tip-index">{stop.number}</span>
          {`${BOARD_COPY.kind[stop.kind]} // ${stop.code}`}
        </span>
        {stop.kind === 'entry' && (
          <span
            className="skill-tree__tip-title"
            aria-hidden="true">
            {stop.spread.label}
          </span>
        )}
        <span className="skill-tree__tip-place">{iced ? BOARD_COPY.iced : stop.place}</span>
        <span
          className="skill-tree__tip-teaser"
          aria-hidden="true">
          {stop.spread.teaser}
        </span>
        {reset && (
          <span
            className="skill-tree__tip-action"
            aria-hidden="true">
            {BOARD_COPY.resetHint[reset.state]}
          </span>
        )}
      </span>
    </>
  )

  return (
    <li
      className={cx(
        'skill-tree__perk',
        `skill-tree__perk--tip-${stop.side}`,
        stop.kind === 'entry' && 'skill-tree__perk--entry',
        unlocked ? 'skill-tree__perk--unlocked' : 'skill-tree__perk--available',
        active && 'skill-tree__perk--active',
        linked && 'skill-tree__perk--linked',
        reset && reset.state !== 'idle' && `skill-tree__perk--${reset.state}`,
      )}
      style={perkSlot(stop)}>
      {reset ? (
        <>
          <button
            type="button"
            className="skill-tree__tile"
            aria-label={CHROME.reset.label}
            onClick={reset.press}
            {...aimHandlers}>
            {content}
          </button>
          <ResetStatus state={reset.state} />
        </>
      ) : (
        <Link
          to={stop.spread.path}
          className="skill-tree__tile"
          aria-current={here ? 'page' : undefined}
          {...aimHandlers}>
          {content}
        </Link>
      )}
    </li>
  )
}
