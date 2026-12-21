import { SeededRandom } from '@/shared/random/seeded-random'
import { BOARD, STUBS } from '@cyberpunk/constants/map'

import { HALF, MAP_JACK, MAP_ROUTE, MAP_SOCKETS, type Point } from './map-layout'

export type BoardStub = { d: string; pad: Point; label: string }

// Loose wiring that runs off each tile and out toward the board edges, like the reference's bus lines.
const buildStubs = (): BoardStub[] => {
  const random = new SeededRandom(STUBS.seed)
  const next = random.next
  const stubs: BoardStub[] = []
  const [rootX, rootY] = BOARD.root
  const lanesSpec = STUBS.rootLanes

  for (let lane = 0; lane < lanesSpec.count; lane += 1) {
    const y = rootY - lanesSpec.top + lane * lanesSpec.step
    const bend = rootX - HALF - lanesSpec.bendInset - lane * lanesSpec.bendStep
    const middle = (lanesSpec.count - 1) / 2
    const drop =
      (lane < lanesSpec.count / 2 ? -1 : 1) *
      (lanesSpec.drop + Math.abs(lane - middle) * lanesSpec.dropStep)
    stubs.push({
      d: `M${rootX - HALF - STUBS.pad} ${y}H${bend}L${bend - lanesSpec.turn} ${y + Math.sign(drop) * lanesSpec.turn}V${y + drop}H0`,
      pad: [0, y + drop],
      label: '',
    })
  }

  stubs.push({
    d: `M${MAP_JACK.x - MAP_JACK.size / 2 - STUBS.pad} ${MAP_JACK.y}H0`,
    pad: [0, MAP_JACK.y],
    label: '',
  })

  // A stub only leaves a tile on a side with no tile stacked there and no outer lane running
  // past, so it never crosses a caption or a live wire.
  const nodes = [...MAP_ROUTE, ...MAP_SOCKETS]
  const lanes = MAP_ROUTE.flatMap((stop) => (stop.lane === undefined ? [] : [stop.lane]))
  const clear = (from: number, to: number) =>
    !lanes.some(
      (lane) =>
        lane > Math.min(from, to) - STUBS.laneClearance &&
        lane < Math.max(from, to) + STUBS.laneClearance,
    )
  for (const node of nodes) {
    const column = nodes.filter(
      (other) => other !== node && Math.abs(other.x - node.x) < STUBS.columnWidth,
    )
    const freeAbove =
      !column.some((other) => other.y < node.y && node.y - other.y < STUBS.columnReach) &&
      clear(node.y - HALF, node.y - HALF - STUBS.sideReach)
    const freeBelow =
      !column.some((other) => other.y > node.y && other.y - node.y < STUBS.columnReach) &&
      clear(node.y + HALF, node.y + HALF + STUBS.sideReach)
    if (!freeAbove && !freeBelow) continue
    // The order of draws below is part of the board: reordering them redraws every stub.
    const s = freeAbove && (!freeBelow || next() < 0.5) ? -1 : 1
    const x = Math.round(node.x - HALF + STUBS.inset + next() * (BOARD.perkSize - STUBS.inset * 2))
    const start = node.y + s * (HALF + STUBS.rise)
    const endY = start + s * (STUBS.drop[0] + Math.round(next() * STUBS.drop[1]))
    const run = (next() < 0.5 ? -1 : 1) * (STUBS.run[0] + Math.round(next() * STUBS.run[1]))
    const endX = x + run
    stubs.push({
      d: `M${x} ${start}V${endY - s * STUBS.turn}L${x + Math.sign(run) * STUBS.turn} ${endY}H${endX}`,
      pad: [endX, endY],
      label: `CN_${random.hex(STUBS.labelWidth)}`,
    })
  }

  return stubs
}

export const BOARD_STUBS: readonly BoardStub[] = buildStubs()
