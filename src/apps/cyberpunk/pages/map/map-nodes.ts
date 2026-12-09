import { NETWATCH } from '@cyberpunk/content/netwatch'
import {
  type PerkIcon,
  perkIconUrl,
  SITE_ROUTE,
  type SiteStop,
} from '@cyberpunk/content/site-map'
import { JOURNAL_INDEX, type SpreadMeta, SPREADS } from '@cyberpunk/content/spreads'

import { seeded } from './seeded'

export { type PerkIcon, perkIconUrl }

/** Shared coordinate space for the circuit board, the perk tiles and the backdrop waves. */
export const MAP_WIDTH = 1200
export const MAP_HEIGHT = 500
/** Perk tiles are square, this many plate units across. */
export const PERK_SIZE = 62

type Point = readonly [number, number]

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

export type MapTrace = {
  from: string
  to: string
  /** Parallel hairlines of one bundle; the middle strand carries the flow animation. */
  strands: string[]
  /** Decorative traces never light up; only spread-to-spread wiring does. */
  live: boolean
}

const ROOT: Point = [96, 252]
const CHAPTER_X = 276
const ENTRY_X = 472
const ROW_STEP = 104
const ROW_MIN = 96
const ROW_MAX = 408

/** Tile centres sit on a 4-unit grid so bundles meet the connector pins squarely. */
const snap = (value: number) => Math.round(value / 4) * 4

const codeOf = (index: number) => `PRK_${String(index + 1).padStart(4, '0')}`

const chapterSpot = (spread: SpreadMeta): Point => {
  const board = spread.board
  if (!board) return [CHAPTER_X, ROOT[1]]
  return 'row' in board ? [CHAPTER_X, board.row] : [board.cell[0], board.cell[1]]
}

// A column of entries centres on the Archive row, then slides to stay inside the board.
const entryRows = (count: number) => {
  const centre = chapterSpot(SPREADS[JOURNAL_INDEX])[1]
  if (count === 0) return []
  const rows = Array.from(
    { length: count },
    (_, index) => centre + (index - (count - 1) / 2) * ROW_STEP,
  )
  const shift =
    Math.min(0, ROW_MAX - Math.max(...rows)) || Math.max(0, ROW_MIN - Math.min(...rows))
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
      return { ...stop, x: ROOT[0], y: ROOT[1], code, side: 'right' }
    if (stop.kind === 'entry') {
      const y = rows[entryRow++]
      return { ...stop, x: ENTRY_X, y, code, side: 'right' }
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
    cell: [616, 96],
    parent: NETWATCH.parent,
    trap: { path: NETWATCH.path, gate: NETWATCH.gate },
  },
  { cell: [616, 200] },
]

// Sockets fill open cells only, each wired to its own parent or the closest tile to its left.
const buildSockets = (): MapSocket[] => {
  const nodes: { id: string; x: number; y: number }[] = [...MAP_ROUTE]
  const sockets: MapSocket[] = []

  SOCKET_SPOTS.forEach(({ cell: [x, y], parent: pinned, trap }, index) => {
    if (nodes.some((node) => Math.hypot(node.x - x, node.y - y) < 90)) return
    const parent =
      nodes.find((node) => node.id === pinned) ??
      nodes
        .filter((node) => node.x < x - 60)
        .sort(
          (a, b) =>
            Math.abs(a.y - y) + (x - a.x) * 0.3 - (Math.abs(b.y - y) + (x - b.x) * 0.3),
        )[0]
    if (!parent) return
    const socket: MapSocket = {
      id: `socket:${index}`,
      x,
      y,
      parent: parent.id,
      code: `PRK_${(0x0a10 + index * 0x37).toString(16).toUpperCase()}`,
      ...(trap ? { trap } : {}),
    }
    sockets.push(socket)
    nodes.push(socket)
  })

  return sockets
}

export const MAP_SOCKETS: readonly MapSocket[] = buildSockets()

/** The exit plug: a smaller tile under the root, clear of its wire fan; the plate's bleed crops the board edge. */
export const MAP_JACK = { x: ROOT[0], y: 412, size: 44, code: 'JCK_OUT' } as const

const HALF = PERK_SIZE / 2
const CHAMFER = 10

const round = (value: number) => Math.round(value * 10) / 10

const STRAND_GAP = 3.5

// Board wiring runs out of the right edge of a tile and into the left edge of the next: horizontal,
// a 45-degree chamfer, vertical, another chamfer, horizontal again. Strand `k` of a bundle shifts
// every segment by the same gap toward the outside of each bend, so the strands stay parallel.
// A bundle bends halfway to its nearest child (`reach`), so a wire to a farther cell turns with
// its siblings and then runs straight between their tiles.
const wire = (
  from: Point,
  to: Point,
  reach: number,
  lane: number,
  spread: number,
  k: number,
) => {
  const sx = from[0] + HALF + 6
  const ex = to[0] - HALF - 6
  const base = to[1] - (from[1] + spread)
  if (Math.abs(base) < 1) {
    const y = round(from[1] + spread - k * STRAND_GAP)
    return `M${sx} ${y}H${ex}`
  }
  const s = Math.sign(base)
  const shift = k * STRAND_GAP
  const sy = round(from[1] + spread - s * shift)
  const ey = round(to[1] - s * shift)
  const mid = round((sx + reach - HALF - 6) / 2 + lane + shift)
  const c = Math.min(CHAMFER, Math.abs(ey - sy) / 2)
  return `M${sx} ${sy}H${mid - c}L${mid} ${sy + s * c}V${ey - s * c}L${mid + c} ${ey}H${ex}`
}

const unit = (from: Point, to: Point): Point => [
  Math.sign(to[0] - from[0]),
  Math.sign(to[1] - from[1]),
]

// An orthogonal polyline with chamfered corners. Strand `k` shifts every segment by the same gap
// to its left, so the strands of a bundle stay parallel through every bend.
const chamfered = (points: readonly Point[], k: number) => {
  const offset = k * STRAND_GAP
  const dirs = points.slice(1).map((point, index) => unit(points[index], point))
  const shifted = points.map(([x, y], index): Point => {
    const around = [dirs[index - 1], dirs[index]].filter(Boolean)
    const vertical = around.find(([dx]) => dx === 0)
    const horizontal = around.find(([, dy]) => dy === 0)
    return [
      x - (vertical ? offset * vertical[1] : 0),
      y + (horizontal ? offset * horizontal[0] : 0),
    ]
  })
  const last = shifted.length - 1
  let d = `M${round(shifted[0][0])} ${round(shifted[0][1])}`
  for (let index = 1; index < last; index += 1) {
    const [x, y] = shifted[index]
    const [ix, iy] = dirs[index - 1]
    const [ox, oy] = dirs[index]
    const c = Math.min(
      CHAMFER,
      Math.hypot(x - shifted[index - 1][0], y - shifted[index - 1][1]) / 2,
      Math.hypot(shifted[index + 1][0] - x, shifted[index + 1][1] - y) / 2,
    )
    d += `L${round(x - ix * c)} ${round(y - iy * c)}L${round(x + ox * c)} ${round(y + oy * c)}`
  }
  return `${d}L${round(shifted[last][0])} ${round(shifted[last][1])}`
}

// A wire to a free cell leaves with its siblings, climbs or drops to an outer lane clear of every
// tile, runs along it and comes back in just before the cell.
const laneWire = (
  from: Point,
  to: Point,
  laneY: number,
  reach: number,
  lane: number,
  spread: number,
  k: number,
) => {
  const sx = from[0] + HALF + 6
  const ex = to[0] - HALF - 6
  const sy = from[1] + spread
  const bend = (sx + reach - HALF - 6) / 2 + lane
  const drop = ex - CHAMFER * 2
  return chamfered(
    [
      [sx, sy],
      [bend, sy],
      [bend, laneY],
      [drop, laneY],
      [drop, to[1]],
      [ex, to[1]],
    ],
    k,
  )
}

const buildTraces = (): MapTrace[] => {
  const nodes = new Map<string, { x: number; y: number; lane?: number }>(
    [...MAP_ROUTE, ...MAP_SOCKETS].map((node) => [node.id, node]),
  )
  const edges = [
    ...MAP_ROUTE.filter((stop) => stop.parent).map((stop) => ({
      from: stop.parent as string,
      to: stop.id,
      live: true,
    })),
    ...MAP_SOCKETS.map((socket) => ({ from: socket.parent, to: socket.id, live: false })),
  ]

  return edges.map((edge) => {
    // Siblings leave the parent top to bottom in the order of the rows (or lanes) they reach.
    const level = (node: { y: number; lane?: number }) => node.lane ?? node.y
    const siblings = edges
      .filter((other) => other.from === edge.from)
      .map((other) => nodes.get(other.to)!)
      .sort((a, b) => level(a) - level(b) || a.x - b.x)
    const from = nodes.get(edge.from)!
    const to = nodes.get(edge.to)!
    const order = siblings.indexOf(to) - (siblings.length - 1) / 2
    const reach = Math.min(...siblings.map((sibling) => sibling.x))
    const strands = edge.live ? [-1, 0, 1] : [-0.5, 0.5]
    // The sibling that runs farthest from the parent's row turns first, so bundles nest
    // instead of one bundle's run crossing another's drop.
    const lane = -Math.abs(order) * 14
    const spread = Math.round(order * 12)
    return {
      ...edge,
      strands: strands.map((k) =>
        to.lane === undefined
          ? wire([from.x, from.y], [to.x, to.y], reach, lane, spread, k)
          : laneWire([from.x, from.y], [to.x, to.y], to.lane, reach, lane, spread, k),
      ),
    }
  })
}

export const MAP_TRACES: readonly MapTrace[] = buildTraces()

export type BoardStub = { d: string; pad: Point; label: string }

// Loose wiring that runs off each tile and out toward the board edges, like the reference's bus lines.
const buildStubs = (): BoardStub[] => {
  const random = seeded(2077)
  const stubs: BoardStub[] = []
  const hex = () =>
    Math.floor(random() * 0xffff)
      .toString(16)
      .toUpperCase()
      .padStart(4, '0')

  for (let lane = 0; lane < 4; lane += 1) {
    const y = ROOT[1] - 18 + lane * 12
    const bend = ROOT[0] - HALF - 14 - lane * 8
    const drop = (lane < 2 ? -1 : 1) * (18 + Math.abs(lane - 1.5) * 24)
    stubs.push({
      d: `M${ROOT[0] - HALF - 4} ${y}H${bend}L${bend - 12} ${y + Math.sign(drop) * 12}V${y + drop}H0`,
      pad: [0, y + drop],
      label: '',
    })
  }

  stubs.push({
    d: `M${MAP_JACK.x - MAP_JACK.size / 2 - 4} ${MAP_JACK.y}H0`,
    pad: [0, MAP_JACK.y],
    label: '',
  })

  // A stub only leaves a tile on a side with no tile stacked there and no outer lane running
  // past, so it never crosses a caption or a live wire.
  const nodes = [...MAP_ROUTE, ...MAP_SOCKETS]
  const lanes = MAP_ROUTE.flatMap((stop) => (stop.lane === undefined ? [] : [stop.lane]))
  const clear = (from: number, to: number) =>
    !lanes.some(
      (lane) => lane > Math.min(from, to) - 10 && lane < Math.max(from, to) + 10,
    )
  for (const node of nodes) {
    const column = nodes.filter(
      (other) => other !== node && Math.abs(other.x - node.x) < 40,
    )
    const freeAbove =
      !column.some((other) => other.y < node.y && node.y - other.y < 150) &&
      clear(node.y - HALF, node.y - HALF - 42)
    const freeBelow =
      !column.some((other) => other.y > node.y && other.y - node.y < 150) &&
      clear(node.y + HALF, node.y + HALF + 42)
    if (!freeAbove && !freeBelow) continue
    const s = freeAbove && (!freeBelow || random() < 0.5) ? -1 : 1
    const x = Math.round(node.x - HALF + 12 + random() * (PERK_SIZE - 24))
    const start = node.y + s * (HALF + 22)
    const endY = start + s * (10 + Math.round(random() * 10))
    const run = (random() < 0.5 ? -1 : 1) * (22 + Math.round(random() * 34))
    const endX = x + run
    stubs.push({
      d: `M${x} ${start}V${endY - s * 6}L${x + Math.sign(run) * 6} ${endY}H${endX}`,
      pad: [endX, endY],
      label: `CN_${hex()}`,
    })
  }

  return stubs
}

export const BOARD_STUBS: readonly BoardStub[] = buildStubs()

export const toPercent = ({ x, y }: { x: number; y: number }) => ({
  x: `${(x / MAP_WIDTH) * 100}%`,
  y: `${(y / MAP_HEIGHT) * 100}%`,
})
