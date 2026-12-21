import { BOARD, JACK, LABELS, SOCKETS } from '@cyberpunk/constants/map'
import { NETWATCH } from '@cyberpunk/content/netwatch'
import { SITE_ROUTE, type SiteStop } from '@cyberpunk/content/site-map'
import { JOURNAL_INDEX, type SpreadMeta, SPREADS } from '@cyberpunk/content/spreads'

export type Point = readonly [number, number]

/** A website-map stop placed on the board. */
export type MapStop = SiteStop & {
  x: number
  y: number
  code: string
  /** Which way the tooltip opens, so it stays on the open board. */
  side: 'left' | 'right'
  /** The outer lane its wire runs along, for a perk placed on a free cell. */
  lane?: number
}

/** A route hidden behind a socket, live once the reader has solved its gate's breach rule. */
export type SocketTrap = { path: string; gate: string }

/** A locked socket: board furniture with no spread behind it, unless it hides a trap. */
export type MapSocket = {
  id: string
  x: number
  y: number
  parent: string
  code: string
  trap?: SocketTrap
}

export const HALF = BOARD.perkSize / 2

const snap = (value: number) => Math.round(value / BOARD.grid) * BOARD.grid

const codeOf = (index: number) =>
  `PRK_${String(index + 1).padStart(LABELS.perkCodeWidth, '0')}`

const chapterSpot = (spread: SpreadMeta): Point => {
  const board = spread.board
  if (!board) return [BOARD.chapterX, BOARD.root[1]]
  return 'row' in board ? [BOARD.chapterX, board.row] : [board.cell[0], board.cell[1]]
}

// A column of entries centres on the Archive row, then slides to stay inside the board.
const entryRows = (count: number) => {
  const centre = chapterSpot(SPREADS[JOURNAL_INDEX])[1]
  if (count === 0) return []
  const rows = Array.from(
    { length: count },
    (_, index) => centre + (index - (count - 1) / 2) * BOARD.rowStep,
  )
  const shift =
    Math.min(0, BOARD.rowMax - Math.max(...rows)) ||
    Math.max(0, BOARD.rowMin - Math.min(...rows))
  return rows.map((row) => snap(row + shift))
}

// Places each website-map stop on the board: the root at the left, chapters on their rows or
// cells, and the Archive's entries in a column beside it.
const buildRoute = (): MapStop[] => {
  const rows = entryRows(SITE_ROUTE.filter((stop) => stop.kind === 'entry').length)
  let entryRow = 0

  return SITE_ROUTE.map((stop, index) => {
    const code = codeOf(index)
    if (stop.kind === 'root')
      return { ...stop, x: BOARD.root[0], y: BOARD.root[1], code, side: 'right' }
    if (stop.kind === 'entry') {
      const y = rows[entryRow++]
      return { ...stop, x: BOARD.entryX, y, code, side: 'right' }
    }
    const [x, y] = chapterSpot(stop.spread)
    const board = stop.spread.board
    const lane = board && 'lane' in board ? board.lane : undefined
    return { ...stop, x, y, code, side: 'right', lane }
  })
}

/** Every perk on the board, in reading order: the counter, prev/next and the map agree. */
export const MAP_ROUTE: readonly MapStop[] = buildRoute()

type SocketSpot = { cell: Point; parent?: string; trap?: SocketTrap }

const SOCKET_SPOTS: readonly SocketSpot[] = [
  {
    cell: SOCKETS.trapCell,
    parent: NETWATCH.parent,
    trap: { path: NETWATCH.path, gate: NETWATCH.gate },
  },
  { cell: SOCKETS.spareCell },
]

// Sockets fill open cells only, each wired to its own parent or the closest tile to its left.
const buildSockets = (): MapSocket[] => {
  const nodes: { id: string; x: number; y: number }[] = [...MAP_ROUTE]
  const sockets: MapSocket[] = []
  const cost = (node: { x: number; y: number }, x: number, y: number) =>
    Math.abs(node.y - y) + (x - node.x) * SOCKETS.distanceWeight

  SOCKET_SPOTS.forEach(({ cell: [x, y], parent: pinned, trap }, index) => {
    if (nodes.some((node) => Math.hypot(node.x - x, node.y - y) < SOCKETS.clearance)) return
    const parent =
      nodes.find((node) => node.id === pinned) ??
      nodes
        .filter((node) => node.x < x - SOCKETS.leftOffset)
        .sort((a, b) => cost(a, x, y) - cost(b, x, y))[0]
    if (!parent) return
    const socket: MapSocket = {
      id: `socket:${index}`,
      x,
      y,
      parent: parent.id,
      code: `PRK_${(SOCKETS.codeBase + index * SOCKETS.codeStep).toString(16).toUpperCase()}`,
      ...(trap ? { trap } : {}),
    }
    sockets.push(socket)
    nodes.push(socket)
  })

  return sockets
}

export const MAP_SOCKETS: readonly MapSocket[] = buildSockets()

/** The exit plug: a smaller tile under the root, clear of its wire fan; the plate's bleed crops the board edge. */
export const MAP_JACK = { x: BOARD.root[0], ...JACK } as const

/** A board position as percentages of the plate, for CSS. */
export const toPercent = ({ x, y }: { x: number; y: number }) => ({
  x: `${(x / BOARD.width) * 100}%`,
  y: `${(y / BOARD.height) * 100}%`,
})
