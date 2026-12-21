/** Balance for the Breach riddle. The engine resolves one preset when the riddle mounts. */
export type BreachGameConfig = {
  /** Cells per side of the square matrix. */
  size: number
  sequenceLength: number
  /** Buffer slots. Omit to use sequenceLength + BREACH_GAME_DEFAULTS.bufferSpare. */
  buffer?: number
  /** Free picks before the sequence starts on the planted path, so it rarely begins in the top row. */
  lead: number
  /** Copies of sequence codes scattered off the path, as false starts. */
  decoys: number
  /** Time to land the sequence once the first code is picked. */
  timeMs: number
  /** The clock turns urgent once this much time is left. */
  hurryMs?: number
  /** How long ACCESS GRANTED holds before the real page turns in. */
  solvedHoldMs?: number
}

export const BREACH_GAME_DEFAULTS = {
  bufferSpare: 2,
  hurryMs: 5_000,
  solvedHoldMs: 1_100,
} as const

// Phone cells must stay touch-sized, so the phone grid is a size smaller.
export const BREACH_GAME = {
  desktop: { size: 7, sequenceLength: 5, lead: 1, decoys: 8, timeMs: 15_000 },
  phone: { size: 6, sequenceLength: 4, lead: 1, decoys: 6, timeMs: 15_000 },
} as const satisfies Record<'desktop' | 'phone', BreachGameConfig>

// The six canonical Breach Protocol codes, plus six more so a dense grid does not
// read as the same handful of pairs tiled over and over.
export const BREACH_CODES = [
  '1C',
  '55',
  '7A',
  'BD',
  'E9',
  'FF',
  '2B',
  '3D',
  '4A',
  '6F',
  '8C',
  'D4',
] as const

/** Suffixes that give the sequence reroll and the decoys their own seeded streams. */
export const BREACH_SEED_STREAMS = { sequence: 'sequence', decoys: 'decoys' } as const

/** The free-play game's seed; it never matches a gate's rule, so playing unlocks nothing. */
export const FREE_PLAY_SEED = 'game:breach-protocol'
