import './hero-sky.sass'

import type { CSSProperties } from 'react'

/**
 * The hero's night sky: three star layers at different depths, a few twinkling stars and passing
 * satellites. Stars are drawn here, not in the photo, so they stay sharp at any size and can move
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
  { depth: 'far', tile: 420, count: 110, radius: [0.35, 0.8] },
  { depth: 'mid', tile: 640, count: 60, radius: [0.5, 1.15] },
  { depth: 'near', tile: 920, count: 18, radius: [0.8, 1.7] },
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
const TWINKLES = Array.from({ length: 12 }, () => ({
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
  </div>
)
