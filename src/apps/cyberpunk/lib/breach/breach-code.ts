import { SeededRandom } from '@/shared/random/seeded-random'
import { BREACH_CODES, BREACH_SEED_STREAMS } from '@cyberpunk/constants/breach'

type BreachCode = { size: number; cells: string[]; path: number[] }

/**
 * A deterministic matrix for a destination, so re-renders never reshuffle it. The path follows
 * the Breach Protocol rule: a cell in row 0, then alternately a free cell in the current column
 * and in the current row.
 */
const buildBreachCode = (seed: string, size: number, steps: number): BreachCode => {
  const random = SeededRandom.fromString(seed)

  const cells = Array.from({ length: size * size }, () => random.pick(BREACH_CODES))
  const path: number[] = []
  let row = 0
  let col = 0

  for (let step = 0; step < steps; step++) {
    const alongRow = step % 2 === 0
    const free = Array.from({ length: size }, (_, k) =>
      alongRow ? row * size + k : k * size + col,
    ).filter((cell) => !path.includes(cell))
    if (free.length === 0) break
    const cell = random.pick(free)
    path.push(cell)
    row = Math.floor(cell / size)
    col = cell % size
  }

  return { size, cells, path }
}

export type BreachDifficulty = {
  size: number
  sequence: number
  buffer: number
  /** Free picks before the sequence starts, so it rarely begins in the top row. */
  lead: number
  /** Extra copies of the sequence's codes scattered off the path, as false starts. */
  decoys: number
}

export type BreachPuzzle = {
  size: number
  cells: string[]
  /** The codes to land in the buffer, in order. */
  sequence: string[]
  buffer: number
  /** The planted solution, lead picks included. */
  path: number[]
}

/**
 * A playable matrix. The sequence is planted along a legal path after `lead` free picks, so every
 * puzzle can be solved within `lead + sequence` picks; decoys never touch that path. Adjacent
 * sequence codes always differ, since a repeated code takes no buffer slot.
 */
export const buildBreachPuzzle = (
  seed: string,
  { size, sequence, buffer, lead, decoys }: BreachDifficulty,
): BreachPuzzle => {
  const { cells, path } = buildBreachCode(seed, size, lead + sequence)
  const planted = path.slice(lead)

  const reroll = SeededRandom.fromString(`${seed}:${BREACH_SEED_STREAMS.sequence}`)
  for (let k = 1; k < planted.length; k++) {
    const previous = cells[planted[k - 1]]
    if (cells[planted[k]] !== previous) continue
    cells[planted[k]] = reroll.pick(BREACH_CODES.filter((code) => code !== previous))
  }
  const codes = planted.map((cell) => cells[cell])

  const random = SeededRandom.fromString(`${seed}:${BREACH_SEED_STREAMS.decoys}`)
  const open = cells.map((_, cell) => cell).filter((cell) => !path.includes(cell))
  for (let k = 0; k < decoys && open.length > 0; k++) {
    const [cell] = open.splice(random.int(open.length), 1)
    cells[cell] = random.pick(codes)
  }

  return { size, cells, sequence: codes, buffer, path }
}
