import './hero-sky.sass'

import type { CSSProperties } from 'react'

/**
 * The hero's night sky: three star layers at different depths, twinkling stars, passing satellites
 * and the odd shooting star. Stars are drawn here, not in the photo, so they stay sharp at any size and can move
 * on their own for the parallax. Positions come from a fixed seed, so every load draws the same sky.
 */

const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

type Depth = 'far' | 'mid' | 'near'
type Tint = 'cool' | 'white' | 'warm'
type Glow = 'dim' | 'soft' | 'bright' | 'halo'

/** A layer is one repeating tile in CSS pixels; tile sizes differ so the repeats never line up. */
const LAYERS: readonly {
  depth: Depth
  tile: number
  count: number
  radius: [number, number]
}[] = [
  { depth: 'far', tile: 420, count: 500, radius: [0.35, 0.8] },
  { depth: 'mid', tile: 640, count: 260, radius: [0.5, 1.15] },
  { depth: 'near', tile: 920, count: 56, radius: [0.8, 1.7] },
]

const TINTS: readonly Tint[] = ['cool', 'cool', 'white', 'white', 'white', 'warm']

const circle = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`

/** Stars grouped by tint and glow into a handful of paths, so a layer is a few DOM nodes. */
const drawLayer = (
  { depth, tile, count, radius: [min, max] }: (typeof LAYERS)[number],
  seed: number,
) => {
  const random = seeded(seed)
  const groups = new Map<string, { tint: Tint; glow: Glow; d: string }>()
  const add = (tint: Tint, glow: Glow, d: string) => {
    const key = `${tint}-${glow}`
    const group = groups.get(key) ?? { tint, glow, d: '' }
    group.d += d
    groups.set(key, group)
  }

  for (let index = 0; index < count; index++) {
    // Many faint stars, few bright ones.
    const weight = random() ** 4
    const r = min + (max - min) * weight
    const x = r + random() * (tile - 2 * r)
    const y = r + random() * (tile - 2 * r)
    const tint = TINTS[Math.floor(random() * TINTS.length)]
    const glow: Glow = weight > 0.55 ? 'bright' : weight > 0.18 ? 'soft' : 'dim'
    add(tint, glow, circle(x, y, r))
    if (depth === 'near' && glow === 'bright') add(tint, 'halo', circle(x, y, r * 3.2))
  }

  return { depth, tile, paths: [...groups.values()] }
}

const STAR_LAYERS = LAYERS.map((layer, index) => drawLayer(layer, 7 + index * 31))

const twinkleRandom = seeded(97)
const TWINKLES = Array.from({ length: 32 }, () => ({
  left: `${(twinkleRandom() * 100).toFixed(2)}%`,
  top: `${(twinkleRandom() * 100).toFixed(2)}%`,
  '--hero-twinkle-size': `${(1.6 + twinkleRandom() * 1.4).toFixed(2)}px`,
  '--hero-twinkle-duration': `${(3 + twinkleRandom() * 4).toFixed(2)}s`,
  '--hero-twinkle-delay': `${(-twinkleRandom() * 7).toFixed(2)}s`,
}))

/** Steady, slow dots crossing the sky; each cycle includes time out of sight. */
const SATELLITES = [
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
]

/**
 * Shooting stars: a short flight down and to the left, then a long wait. `angle` is the heading in
 * degrees (0 points right, 90 down); the streak is drawn along it, head first. `color` names one of
 * the --landing-night-meteor-* tokens.
 */
const METEORS = (
  [
    {
      left: 78,
      top: 8,
      angle: 152,
      distance: 300,
      duration: 9,
      delay: 2,
      color: 'white',
    },
    {
      left: 92,
      top: 22,
      angle: 158,
      distance: 260,
      duration: 13,
      delay: 7,
      color: 'blue',
    },
    {
      left: 62,
      top: 4,
      angle: 148,
      distance: 340,
      duration: 17,
      delay: 12,
      color: 'orange',
    },
    {
      left: 85,
      top: 34,
      angle: 160,
      distance: 220,
      duration: 23,
      delay: 4,
      color: 'blue',
    },
  ] as const
).map(({ left, top, angle, distance, duration, delay, color }) => {
  const radians = (angle * Math.PI) / 180
  return {
    left: `${left}%`,
    top: `${top}%`,
    '--hero-meteor-color': `var(--landing-night-meteor-${color})`,
    '--hero-meteor-angle': `${angle}deg`,
    '--hero-meteor-dx': `${(Math.cos(radians) * distance).toFixed(1)}px`,
    '--hero-meteor-dy': `${(Math.sin(radians) * distance).toFixed(1)}px`,
    '--hero-meteor-duration': `${duration}s`,
    '--hero-meteor-delay': `${delay}s`,
  }
})

export const HeroSky = () => (
  <div
    className="hero-sky"
    aria-hidden="true">
    {STAR_LAYERS.map((layer) => (
      <svg
        key={layer.depth}
        className={`hero-sky__layer hero-sky__layer--${layer.depth}`}
        focusable="false">
        <defs>
          <pattern
            id={`hero-sky-${layer.depth}`}
            width={layer.tile}
            height={layer.tile}
            patternUnits="userSpaceOnUse">
            {layer.paths.map((path) => (
              <path
                key={`${path.tint}-${path.glow}`}
                className={`hero-sky__stars hero-sky__stars--${path.tint} hero-sky__stars--${path.glow}`}
                d={path.d}
              />
            ))}
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#hero-sky-${layer.depth})`}
        />
      </svg>
    ))}
    <div className="hero-sky__layer hero-sky__layer--near">
      {TWINKLES.map((twinkle) => (
        <span
          key={`${twinkle.left}-${twinkle.top}`}
          className="hero-sky__twinkle"
          style={twinkle as CSSProperties}
        />
      ))}
    </div>
    <div className="hero-sky__layer hero-sky__layer--mid">
      {SATELLITES.map((satellite) => (
        <span
          key={satellite.top}
          className="hero-sky__satellite"
          style={satellite as CSSProperties}
        />
      ))}
    </div>
    <div className="hero-sky__meteors">
      {METEORS.map((meteor) => (
        <span
          key={`${meteor.left}-${meteor.top}`}
          className="hero-sky__meteor"
          style={meteor as CSSProperties}
        />
      ))}
    </div>
  </div>
)
