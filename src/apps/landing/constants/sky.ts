// The hero's night sky (lib/sky/star-field.ts). Every value feeds a seeded generator, so changing
// one redraws the sky.

export type SkyDepth = 'far' | 'mid' | 'near'
export type SkyTint = 'cool' | 'white' | 'warm'

/** A layer is one repeating tile in CSS pixels; tile sizes differ so the repeats never line up. */
export const STAR_LAYERS: readonly {
  depth: SkyDepth
  tile: number
  count: number
  radius: readonly [number, number]
}[] = [
  { depth: 'far', tile: 420, count: 500, radius: [0.35, 0.8] },
  { depth: 'mid', tile: 640, count: 260, radius: [0.5, 1.15] },
  { depth: 'near', tile: 920, count: 56, radius: [0.8, 1.7] },
]

/** Layer `i` draws from seed `base + i * step`. */
export const STAR_SEED = { base: 7, step: 31 } as const

/** Tints drawn with equal odds, so repeats weight the mix. */
export const STAR_TINTS: readonly SkyTint[] = [
  'cool',
  'cool',
  'white',
  'white',
  'white',
  'warm',
]

/** Star weights are a random value to this power: many faint stars, few bright ones. */
export const STAR_WEIGHT_EXPONENT = 4

/** Weights above `bright` glow brightly, above `soft` softly, the rest stay dim. */
export const STAR_GLOW = { bright: 0.55, soft: 0.18 } as const

/** Bright near stars get a halo this many times their radius. */
export const STAR_HALO_SCALE = 3.2

export const TWINKLE = {
  seed: 97,
  count: 32,
  /** Pixels: minimum, then the random spread added to it. */
  size: [1.6, 1.4],
  /** Seconds. */
  duration: [3, 4],
  /** Seconds before the first cycle, drawn as a negative delay up to this. */
  delay: 7,
} as const

/** Steady, slow dots crossing the sky; each cycle includes time out of sight. */
export const SATELLITES = [
  {
    top: '22%',
    '--hero-satellite-duration': '84s',
    '--hero-satellite-delay': '-12s',
    '--hero-satellite-rise': '-7vh',
  },
  {
    top: '48%',
    '--hero-satellite-duration': '112s',
    '--hero-satellite-delay': '-64s',
    '--hero-satellite-rise': '-14vh',
  },
  {
    top: '9%',
    '--hero-satellite-duration': '146s',
    '--hero-satellite-delay': '-101s',
    '--hero-satellite-rise': '5vh',
  },
] as const

/**
 * Shooting stars: a short flight down and to the left, then a long wait. `left` and `top` are
 * percentages, `angle` is the heading in degrees (0 points right, 90 down) and the streak is drawn
 * along it, head first. `distance` is in pixels, `duration` and `delay` in seconds. `color` names one
 * of the --landing-night-meteor-* tokens.
 */
export const METEORS = [
  { left: 78, top: 8, angle: 152, distance: 300, duration: 9, delay: 2, color: 'white' },
  { left: 92, top: 22, angle: 158, distance: 260, duration: 13, delay: 7, color: 'blue' },
  {
    left: 62,
    top: 4,
    angle: 148,
    distance: 340,
    duration: 17,
    delay: 12,
    color: 'orange',
  },
  { left: 85, top: 34, angle: 160, distance: 220, duration: 23, delay: 4, color: 'blue' },
] as const
