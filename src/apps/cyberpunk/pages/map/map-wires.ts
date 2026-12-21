import { WIRES } from '@cyberpunk/constants/map'

import { HALF, MAP_ROUTE, MAP_SOCKETS, type Point } from './map-layout'

export type MapTrace = {
  from: string
  to: string
  /** Parallel hairlines of one bundle; the middle strand carries the flow animation. */
  strands: string[]
  /** Decorative traces never light up; only spread-to-spread wiring does. */
  live: boolean
}

const { chamfer: CHAMFER, strandGap: STRAND_GAP, pinOffset: PIN } = WIRES

const round = (value: number) => Math.round(value * 10) / 10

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
  const sx = from[0] + HALF + PIN
  const ex = to[0] - HALF - PIN
  const base = to[1] - (from[1] + spread)
  if (Math.abs(base) < 1) {
    const y = round(from[1] + spread - k * STRAND_GAP)
    return `M${sx} ${y}H${ex}`
  }
  const s = Math.sign(base)
  const shift = k * STRAND_GAP
  const sy = round(from[1] + spread - s * shift)
  const ey = round(to[1] - s * shift)
  const mid = round((sx + reach - HALF - PIN) / 2 + lane + shift)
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
  const sx = from[0] + HALF + PIN
  const ex = to[0] - HALF - PIN
  const sy = from[1] + spread
  const bend = (sx + reach - HALF - PIN) / 2 + lane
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

type Node = { x: number; y: number; lane?: number }

const buildTraces = (): MapTrace[] => {
  const nodes = new Map<string, Node>(
    [...MAP_ROUTE, ...MAP_SOCKETS].map((node) => [node.id, node]),
  )
  const edges = [
    ...MAP_ROUTE.flatMap((stop) =>
      stop.parent ? [{ from: stop.parent, to: stop.id, live: true }] : [],
    ),
    ...MAP_SOCKETS.map((socket) => ({ from: socket.parent, to: socket.id, live: false })),
  ]
  const nodeOf = (id: string): Node => {
    const node = nodes.get(id)
    if (!node) throw new Error(`Map wire to an unplaced node: ${id}`)
    return node
  }

  return edges.map((edge) => {
    // Siblings leave the parent top to bottom in the order of the rows (or lanes) they reach.
    const level = (node: Node) => node.lane ?? node.y
    const siblings = edges
      .filter((other) => other.from === edge.from)
      .map((other) => nodeOf(other.to))
      .sort((a, b) => level(a) - level(b) || a.x - b.x)
    const from = nodeOf(edge.from)
    const to = nodeOf(edge.to)
    const order = siblings.indexOf(to) - (siblings.length - 1) / 2
    const reach = Math.min(...siblings.map((sibling) => sibling.x))
    const strands = edge.live ? WIRES.liveStrands : WIRES.deadStrands
    // The sibling that runs farthest from the parent's row turns first, so bundles nest
    // instead of one bundle's run crossing another's drop.
    const lane = -Math.abs(order) * WIRES.laneStep
    const spread = Math.round(order * WIRES.spreadStep)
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
