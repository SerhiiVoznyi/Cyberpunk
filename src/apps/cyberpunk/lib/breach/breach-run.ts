import type { BreachPuzzle } from './breach-code'
import {
  type BreachCursor,
  bufferCodes,
  cursorAfter,
  hasPickable,
  hasSequence,
  isPickable,
  matchedCount,
} from './breach-rules'

export type BreachPhase = 'ready' | 'running' | 'solved' | 'failed'
export type BreachFailure = 'timeout' | 'buffer'

/**
 * One attempt at a puzzle, immutable: every move returns a new run, so React state can hold it as
 * is. The cursor and the buffer are derived from the picks, which keeps the replay and the game on
 * the same rules.
 */
export class BreachRun {
  /** The buffer: picked codes, minus picks that repeat the code before them. */
  readonly codes: readonly string[]
  readonly cursor: BreachCursor

  private constructor(
    readonly puzzle: BreachPuzzle,
    /** Picked cells in order. */
    readonly picked: readonly number[],
    readonly phase: BreachPhase,
    readonly failure: BreachFailure | null,
    /** Set once the clock's last stretch has started. */
    readonly hurry: boolean,
  ) {
    this.codes = bufferCodes(puzzle.cells, picked)
    this.cursor = cursorAfter(puzzle.size, picked)
  }

  static start(puzzle: BreachPuzzle) {
    return new BreachRun(puzzle, [], 'ready', null, false)
  }

  /** The planted solution's first `steps` picks, for the page-turn replay. */
  static replay(puzzle: BreachPuzzle, steps: number) {
    const picked = puzzle.path.slice(0, steps)
    const phase: BreachPhase = hasSequence(bufferCodes(puzzle.cells, picked), puzzle.sequence)
      ? 'solved'
      : steps === 0
        ? 'ready'
        : 'running'
    return new BreachRun(puzzle, picked, phase, null, false)
  }

  get playing() {
    return this.phase === 'ready' || this.phase === 'running'
  }

  /** Sequence codes already landed at the end of the buffer. */
  get matched() {
    return this.phase === 'solved'
      ? this.puzzle.sequence.length
      : matchedCount(this.codes, this.puzzle.sequence)
  }

  /** The code the buffer needs next, or null once solved. */
  get nextCode(): string | null {
    return this.phase === 'solved' ? null : this.puzzle.sequence[this.matched]
  }

  canPick(cell: number) {
    return this.playing && isPickable(this.puzzle.size, this.cursor, this.picked, cell)
  }

  pick(cell: number): BreachRun {
    if (!this.canPick(cell)) return this
    const picked = [...this.picked, cell]
    const next = new BreachRun(this.puzzle, picked, 'running', null, this.hurry)
    if (hasSequence(next.codes, this.puzzle.sequence)) return next.with('solved', null)
    if (
      next.codes.length >= this.puzzle.buffer ||
      !hasPickable(this.puzzle.size, next.cursor, picked)
    ) {
      return next.with('failed', 'buffer')
    }
    return next
  }

  /** The clock entered its last stretch. */
  hurried(): BreachRun {
    return new BreachRun(this.puzzle, this.picked, this.phase, this.failure, true)
  }

  /** The clock ran out; only a running attempt can time out. */
  expired(): BreachRun {
    return this.phase === 'running' ? this.with('failed', 'timeout') : this
  }

  private with(phase: BreachPhase, failure: BreachFailure | null) {
    return new BreachRun(this.puzzle, this.picked, phase, failure, this.hurry)
  }
}
