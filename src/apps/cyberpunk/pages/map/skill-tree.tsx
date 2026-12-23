import './skill-tree.sass'

import { useState } from 'react'

import { CHROME } from '@cyberpunk/content/chrome'
import { slugOfEntryId } from '@cyberpunk/content/spreads'
import { useBreachGate, useResetVisits, useVisits } from '@cyberpunk/lib/reader'
import { useSheetStack } from '@cyberpunk/lib/sheet-stack'
import { prefetchPost } from '@cyberpunk/services'

import { JackOut } from './jack-out'
import { MAP_ROUTE, MAP_SOCKETS, type MapSocket, type MapStop, type SocketTrap } from './map-layout'
import { Perk } from './perk'
import { briefingFor, neighbours } from './perk-graph'
import { SkillTreeCircuit } from './skill-tree-circuit'
import { Socket, TrapSocket } from './sockets'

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
    const slug = slugOfEntryId(stop.id)
    if (slug !== null) prefetchPost(slug)
    const briefing = briefingFor(stop)
    if (briefing) promote(briefing)
  }
  const release = (id: string) => setAimed((current) => (current === id ? null : current))
  const armed = (socket: MapSocket): socket is MapSocket & { trap: SocketTrap } =>
    !!socket.trap && !isLocked(socket.trap.gate)

  return (
    <nav
      className="skill-tree"
      aria-label={CHROME.siteMap}>
      <SkillTreeCircuit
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
