import './site-map-list.sass'

import { Link, useLocation } from 'react-router-dom'
import { VisuallyHidden } from '@mantine/core'

import { cssVars, cx } from '@/shared/dom/style'
import { perkIconUrl } from '@cyberpunk/constants/assets'
import { CHROME } from '@cyberpunk/content/chrome'
import { BOARD_COPY, SITE_ROUTE, type SiteStop } from '@cyberpunk/content/site-map'
import {
  entrySlugOf,
  entryVisitId,
  slugOfEntryId,
  spreadAt,
} from '@cyberpunk/content/spreads'
import { useBreachGate, useResetVisits, useVisits } from '@cyberpunk/lib/reader'

import { prefetchOnIntent } from '../entry-link/prefetch-on-intent'
import { ResetStatus } from '../reset-status/reset-status'

// An entry is matched by its own id; any other page by the chapter it belongs to.
const currentStopId = (pathname: string) => {
  const slug = entrySlugOf(pathname)
  if (slug !== null) return entryVisitId(slug)
  return spreadAt(pathname)?.id ?? null
}

const prefetchFor = (stop: SiteStop) => {
  const slug = slugOfEntryId(stop.id)
  return slug === null ? {} : prefetchOnIntent(slug)
}

const StopFace = ({ stop, iced = false }: { stop: SiteStop; iced?: boolean }) => (
  <>
    <span
      className="site-map-list__icon"
      style={cssVars({ '--perk-icon': perkIconUrl(iced ? 'locked' : stop.icon) })}
      aria-hidden="true"
    />
    <span
      className="site-map-list__number"
      aria-hidden="true">
      {stop.number}
    </span>
    <span className="site-map-list__label">
      {stop.spread.label}
      {iced && <VisuallyHidden>, {BOARD_COPY.iced}</VisuallyHidden>}
    </span>
  </>
)

/** The website map as a plain list: the same stops as the board, in reading order. */
export const SiteMapList = () => {
  const { pathname } = useLocation()
  const { visited } = useVisits()
  const reset = useResetVisits()
  const { isLocked } = useBreachGate()
  const current = currentStopId(pathname)

  return (
    <nav
      className="site-map-list"
      aria-label={CHROME.siteMap}>
      <ol>
        {SITE_ROUTE.map((stop) => (
          <li
            key={stop.id}
            className={cx(
              'site-map-list__stop',
              `site-map-list__stop--tier-${stop.tier}`,
              stop.kind === 'entry' && 'site-map-list__stop--entry',
            )}>
            {/* On the Map already, its own entry starts over instead of linking to itself. */}
            {stop.kind === 'root' && stop.id === current ? (
              <>
                <button
                  type="button"
                  className="site-map-list__link site-map-list__link--reset"
                  aria-label={CHROME.reset.label}
                  data-reset={reset.state}
                  onClick={reset.press}>
                  <StopFace stop={stop} />
                  <span
                    className="site-map-list__action"
                    aria-hidden="true">
                    {CHROME.reset.listHint[reset.state]}
                  </span>
                </button>
                <ResetStatus state={reset.state} />
              </>
            ) : (
              <Link
                to={stop.spread.path}
                className="site-map-list__link"
                aria-current={stop.id === current ? 'page' : undefined}
                data-visited={visited.has(stop.id) ? '' : undefined}
                {...prefetchFor(stop)}>
                <StopFace
                  stop={stop}
                  iced={isLocked(stop.spread.path)}
                />
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
