/**
 * A deterministic random source (mulberry32), so generated art and puzzles are the same on every
 * render and every visit. Each method draws from the sequence in a fixed order; reordering calls
 * changes everything drawn after them.
 */
export class SeededRandom {
  private state: number

  constructor(seed: number) {
    this.state = seed
  }

  /** A seed from text (FNV-1a), for sources keyed by a route or a slug. */
  static fromString(text: string) {
    return new SeededRandom(hashString(text))
  }

  /** The next value in [0, 1). Bound, so it can be passed around as a plain function. */
  readonly next = (): number => {
    this.state = (this.state + 0x6d2b79f5) | 0
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  /** A whole number in [0, max). */
  int(max: number) {
    return Math.floor(this.next() * max)
  }

  /** A number in [min, max). */
  between(min: number, max: number) {
    return min + this.next() * (max - min)
  }

  pick<T>(items: readonly T[]): T {
    return items[this.int(items.length)]
  }

  /** An uppercase hex number below 16^width, zero-padded to `width` digits. */
  hex(width: number) {
    return this.int(16 ** width - 1)
      .toString(16)
      .toUpperCase()
      .padStart(width, '0')
  }
}

/** 32-bit FNV-1a. */
export const hashString = (text: string) => {
  let hash = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    hash = Math.imul(hash ^ text.charCodeAt(index), 16777619)
  }
  return hash >>> 0
}
