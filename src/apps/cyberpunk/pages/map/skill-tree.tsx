import './skill-tree.sass'

import { useState } from 'react'
import { Link } from 'react-router-dom'

import { RESET_VISITS_LABEL, ResetStatus } from '@cyberpunk/components'
import { CHAPTERS, childVisitId } from '@cyberpunk/content/spreads'
import { type CSSVars, cx } from '@cyberpunk/lib/cx'
import {
  type ResetVisitsState,
  useBreachGate,
  useResetVisits,
  useVisits,
} from '@cyberpunk/lib/reader'
import { useSheetStack } from '@cyberpunk/lib/sheet-stack'
import { formatCompactCount, getJournalManifest, prefetchPost } from '@cyberpunk/services'

import {
  BOARD_STUBS,
  MAP_HEIGHT,
  MAP_JACK,
  MAP_ROUTE,
  MAP_SOCKETS,
  MAP_TRACES,
  MAP_WIDTH,
  type MapSocket,
  type MapStop,
  type PerkIcon,
  perkIconUrl,
  type SocketTrap,
  toPercent,
} from './map-nodes'

type Visits = ReturnType<typeof useVisits>

// Entries are filed under the Archive, so aiming at one brings its briefing forward.
const briefingFor = (stop: MapStop) => {
  const id = stop.kind === 'entry' ? stop.parent : stop.id
  return CHAPTERS.some((chapter) => chapter.id === id) ? id : null
}

const childrenOf = (id: string) => MAP_ROUTE.filter((stop) => stop.parent === id)

const neighbours = (id: string) => {
  const stop = MAP_ROUTE.find((candidate) => candidate.id === id)
  return new Set([
    ...(stop?.parent ? [stop.parent] : []),
    ...childrenOf(id).map(({ id }) => id),
  ])
}

// A perk's level is how much of it the reader has opened: the Archive counts every entry read, a
// collection counts its items, the Map counts chapters, anything else is one visit.
const levelOf = (stop: MapStop, { visited, entryCount }: Visits) => {
  if (stop.spread.id === 'journal') {
    const { total } = getJournalManifest()
    return { points: Math.min(entryCount, total), max: total }
  }
  const items = stop.spread.children?.slugs?.()
  if (stop.kind === 'chapter' && items && items.length > 0) {
    const ids = items.map((slug) => childVisitId(stop.spread, slug))
    return { points: ids.filter((id) => visited.has(id)).length, max: ids.length }
  }
  if (stop.kind === 'root') {
    return {
      points: CHAPTERS.filter((chapter) => visited.has(chapter.id)).length,
      max: CHAPTERS.length,
    }
  }
  return { points: visited.has(stop.id) ? 1 : 0, max: 1 }
}

const TIP_KIND: Record<MapStop['kind'], string> = {
  root: 'Root',
  chapter: 'Chapter',
  entry: 'Entry',
}

const RESET_HINT: Record<ResetVisitsState, string> = {
  idle: 'Press to start over',
  armed: 'Press again to clear progress',
  cleared: 'Progress cleared',
}

type Reset = ReturnType<typeof useResetVisits>

const PerkArt = ({ icon }: { icon: PerkIcon }) => (
  <span
    className="skill-tree__art"
    style={{ '--perk-icon': perkIconUrl(icon) } as CSSVars}
  />
)

const Circuit = ({
  aimed,
  visited,
}: {
  aimed: string | null
  visited: ReadonlySet<string>
}) => (
  <svg
    className="skill-tree__circuit"
    viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false">
    <g className="skill-tree__stubs">
      {BOARD_STUBS.map((stub, index) => (
        <g key={index}>
          <path
            className="skill-tree__stub"
            d={stub.d}
          />
          <rect
            className="skill-tree__pad"
            x={stub.pad[0] - 2.5}
            y={stub.pad[1] - 2.5}
            width={5}
            height={5}
          />
          {stub.label && (
            <text
              className="skill-tree__trace-label"
              x={stub.pad[0] + 5}
              y={stub.pad[1] + 2.5}>
              {stub.label}
            </text>
          )}
        </g>
      ))}
    </g>
    {MAP_TRACES.map((trace) => {
      const lit =
        aimed !== null && trace.live && (trace.from === aimed || trace.to === aimed)
      return (
        <g
          key={`${trace.from}-${trace.to}`}
          className={cx(
            'skill-tree__trace',
            !trace.live && 'skill-tree__trace--dead',
            trace.live && visited.has(trace.to) && 'skill-tree__trace--powered',
            lit && 'skill-tree__trace--lit',
          )}>
          {trace.strands.map((d, index) => (
            <path
              key={index}
              className={cx(
                'skill-tree__strand',
                index === (trace.strands.length - 1) / 2 && 'skill-tree__strand--core',
              )}
              d={d}
            />
          ))}
        </g>
      )
    })}
  </svg>
)

const Perk = ({
  stop,
  visits,
  reset,
  iced,
  active,
  linked,
  onAim,
  onRelease,
}: {
  stop: MapStop
  visits: Visits
  /** The root perk is where the reader already is, so it starts over instead of navigating. */
  reset?: Reset
  /** The stop's route is behind a breach gate the reader has not cracked yet. */
  iced: boolean
  active: boolean
  linked: boolean
  onAim: () => void
  onRelease: () => void
}) => {
  const level = levelOf(stop, visits)
  const here = stop.kind === 'root'
  const unlocked = here || visits.visited.has(stop.id)
  const position = toPercent(stop)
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
          {`${TIP_KIND[stop.kind]} // ${stop.code}`}
        </span>
        {stop.kind === 'entry' && (
          <span
            className="skill-tree__tip-title"
            aria-hidden="true">
            {stop.spread.label}
          </span>
        )}
        <span className="skill-tree__tip-place">
          {iced ? 'ICE protected' : stop.place}
        </span>
        <span
          className="skill-tree__tip-teaser"
          aria-hidden="true">
          {stop.spread.teaser}
        </span>
        {reset && (
          <span
            className="skill-tree__tip-action"
            aria-hidden="true">
            {RESET_HINT[reset.state]}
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
      style={{ '--perk-x': position.x, '--perk-y': position.y } as CSSVars}>
      {reset ? (
        <>
          <button
            type="button"
            className="skill-tree__tile"
            aria-label={RESET_VISITS_LABEL}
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

const SocketTile = ({ socket }: { socket: MapSocket }) => (
  <>
    <span
      className="skill-tree__readout"
      aria-hidden="true">
      <span className="skill-tree__code">{socket.code}</span>
      <span className="skill-tree__level skill-tree__level--empty">0/1</span>
    </span>
    <span
      className="skill-tree__face"
      aria-hidden="true">
      <PerkArt icon="locked" />
    </span>
  </>
)

const Socket = ({ socket }: { socket: MapSocket }) => {
  const position = toPercent(socket)
  return (
    <span
      className="skill-tree__perk skill-tree__perk--locked"
      style={{ '--perk-x': position.x, '--perk-y': position.y } as CSSVars}>
      <span className="skill-tree__tile">
        <SocketTile socket={socket} />
      </span>
    </span>
  )
}

// Still dressed as a dead socket: only the hover tip and a faint red flicker give it away.
const TrapSocket = ({ socket }: { socket: MapSocket & { trap: SocketTrap } }) => {
  const position = toPercent(socket)
  return (
    <span
      className="skill-tree__perk skill-tree__perk--locked skill-tree__perk--trap skill-tree__perk--tip-left"
      style={{ '--perk-x': position.x, '--perk-y': position.y } as CSSVars}>
      <Link
        to={socket.trap.path}
        className="skill-tree__tile"
        aria-label="Unregistered node">
        <SocketTile socket={socket} />
        <span className="skill-tree__tip">
          <span
            className="skill-tree__tip-head"
            aria-hidden="true">
            {`Socket // ${socket.code}`}
          </span>
          <span className="skill-tree__tip-place">Unregistered node</span>
          <span
            className="skill-tree__tip-teaser"
            aria-hidden="true">
            Traffic is moving through a socket that is on no map.
          </span>
        </span>
      </Link>
    </span>
  )
}

// The landing page lives outside the artbook's router basename, so this is a plain document link.
const JackOut = () => {
  const position = toPercent(MAP_JACK)
  return (
    <span
      className="skill-tree__perk skill-tree__perk--jack skill-tree__perk--tip-right"
      style={{ '--perk-x': position.x, '--perk-y': position.y } as CSSVars}>
      <a
        href="/"
        className="skill-tree__tile"
        aria-label="Jack out to the main site">
        <span
          className="skill-tree__face"
          aria-hidden="true">
          <i className="skill-tree__plug las la-plug" />
        </span>
        <span
          className="skill-tree__name"
          aria-hidden="true">
          Jack out
        </span>
        <span
          className="skill-tree__tip"
          aria-hidden="true">
          <span className="skill-tree__tip-head">{`Exit // ${MAP_JACK.code}`}</span>
          <span className="skill-tree__tip-place">Main site</span>
          <span className="skill-tree__tip-teaser">
            Unplug from the artbook and return to the standard site.
          </span>
        </span>
      </a>
    </span>
  )
}

/** The website map drawn as a perk tree: every spread is a perk, wired to the one it opens from. */
export const SkillTree = () => {
  const { order, promote } = useSheetStack()
  const visits = useVisits()
  const reset = useResetVisits()
  const { isLocked } = useBreachGate()
  const [aimed, setAimed] = useState<string | null>(null)
  const linked = aimed ? neighbours(aimed) : new Set<string>()

  const aim = (stop: MapStop) => {
    setAimed(stop.id)
    if (stop.kind === 'entry') prefetchPost(stop.id.slice('post:'.length))
    const briefing = briefingFor(stop)
    if (briefing) promote(briefing)
  }
  const release = (id: string) => setAimed((current) => (current === id ? null : current))
  const armed = (socket: MapSocket): socket is MapSocket & { trap: SocketTrap } =>
    !!socket.trap && !isLocked(socket.trap.gate)

  return (
    <nav
      className="skill-tree"
      aria-label="Website map">
      <Circuit
        aimed={aimed}
        visited={visits.visited}
      />
      <div
        className="skill-tree__sockets"
        aria-hidden="true">
        {MAP_SOCKETS.filter((socket) => !armed(socket)).map((socket) => (
          <Socket
            key={socket.id}
            socket={socket}
          />
        ))}
      </div>
      <ol>
        {MAP_ROUTE.map((stop) => (
          <Perk
            key={stop.id}
            stop={stop}
            visits={visits}
            reset={stop.kind === 'root' ? reset : undefined}
            iced={isLocked(stop.spread.path)}
            active={order[0] === stop.id}
            linked={linked.has(stop.id)}
            onAim={() => aim(stop)}
            onRelease={() => release(stop.id)}
          />
        ))}
      </ol>
      {MAP_SOCKETS.filter(armed).map((socket) => (
        <TrapSocket
          key={socket.id}
          socket={socket}
        />
      ))}
      <JackOut />
    </nav>
  )
}
