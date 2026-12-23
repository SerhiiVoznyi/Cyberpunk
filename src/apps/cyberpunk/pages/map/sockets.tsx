import { Link } from 'react-router-dom'

import { BOARD_COPY } from '@cyberpunk/content/site-map'

import type { MapSocket, SocketTrap } from './map-layout'
import { PerkArt } from './perk'
import { perkSlot } from './perk-slot'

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

/** A dead socket: board furniture with nothing behind it. */
export const Socket = ({ socket }: { socket: MapSocket }) => (
  <span
    className="skill-tree__perk skill-tree__perk--locked"
    style={perkSlot(socket)}>
    <span className="skill-tree__tile">
      <SocketTile socket={socket} />
    </span>
  </span>
)

// Still dressed as a dead socket: only the hover tip and a faint red flicker give it away.
export const TrapSocket = ({ socket }: { socket: MapSocket & { trap: SocketTrap } }) => (
  <span
    className="skill-tree__perk skill-tree__perk--locked skill-tree__perk--trap skill-tree__perk--tip-left"
    style={perkSlot(socket)}>
    <Link
      to={socket.trap.path}
      className="skill-tree__tile"
      aria-label={BOARD_COPY.trap.label}>
      <SocketTile socket={socket} />
      <span className="skill-tree__tip">
        <span
          className="skill-tree__tip-head"
          aria-hidden="true">
          {`${BOARD_COPY.socket} // ${socket.code}`}
        </span>
        <span className="skill-tree__tip-place">{BOARD_COPY.trap.label}</span>
        <span
          className="skill-tree__tip-teaser"
          aria-hidden="true">
          {BOARD_COPY.trap.teaser}
        </span>
      </span>
    </Link>
  </span>
)
