import { cssVars } from '@/shared/style/css'

import { SeededRandom } from '@/shared/random/seeded-random'
import {
  METEORS,
  type SkyDepth,
  type SkyTint,
  STAR_GLOW,
  STAR_HALO_SCALE,
  STAR_LAYERS,
  STAR_SEED,
  STAR_TINTS,
  STAR_WEIGHT_EXPONENT,
  TWINKLE,
} from '@landing/constants/sky'

type Glow = 'dim' | 'soft' | 'bright' | 'halo'

export type StarPath = { tint: SkyTint; glow: Glow; d: string }
export type StarLayer = { depth: SkyDepth; tile: number; paths: StarPath[] }

const circle = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`

/** Stars grouped by tint and glow into a handful of paths, so a layer is a few DOM nodes. */
const drawLayer = (
  { depth, tile, count, radius: [min, max] }: (typeof STAR_LAYERS)[number],
  seed: number,
): StarLayer => {
  const random = new SeededRandom(seed).next
  const groups = new Map<string, StarPath>()
  const add = (tint: SkyTint, glow: Glow, d: string) => {
    const key = `${tint}-${glow}`
    const group = groups.get(key) ?? { tint, glow, d: '' }
    group.d += d
    groups.set(key, group)
  }

  for (let index = 0; index < count; index++) {
    const weight = random() ** STAR_WEIGHT_EXPONENT
    const r = min + (max - min) * weight
    const x = r + random() * (tile - 2 * r)
    const y = r + random() * (tile - 2 * r)
    const tint = STAR_TINTS[Math.floor(random() * STAR_TINTS.length)]
    const glow: Glow =
      weight > STAR_GLOW.bright ? 'bright' : weight > STAR_GLOW.soft ? 'soft' : 'dim'
    add(tint, glow, circle(x, y, r))
    if (depth === 'near' && glow === 'bright')
      add(tint, 'halo', circle(x, y, r * STAR_HALO_SCALE))
  }

  return { depth, tile, paths: [...groups.values()] }
}

export const SKY_LAYERS: readonly StarLayer[] = STAR_LAYERS.map((layer, index) =>
  drawLayer(layer, STAR_SEED.base + index * STAR_SEED.step),
)

const twinkleRandom = new SeededRandom(TWINKLE.seed).next
export const TWINKLES = Array.from({ length: TWINKLE.count }, () =>
  cssVars({
    left: `${(twinkleRandom() * 100).toFixed(2)}%`,
    top: `${(twinkleRandom() * 100).toFixed(2)}%`,
    '--hero-twinkle-size': `${(TWINKLE.size[0] + twinkleRandom() * TWINKLE.size[1]).toFixed(2)}px`,
    '--hero-twinkle-duration': `${(TWINKLE.duration[0] + twinkleRandom() * TWINKLE.duration[1]).toFixed(2)}s`,
    '--hero-twinkle-delay': `${(-twinkleRandom() * TWINKLE.delay).toFixed(2)}s`,
  }),
)

export const METEOR_STYLES = METEORS.map(
  ({ left, top, angle, distance, duration, delay, color }) => {
    const radians = (angle * Math.PI) / 180
    return cssVars({
      left: `${left}%`,
      top: `${top}%`,
      '--hero-meteor-color': `var(--landing-night-meteor-${color})`,
      '--hero-meteor-angle': `${angle}deg`,
      '--hero-meteor-dx': `${(Math.cos(radians) * distance).toFixed(1)}px`,
      '--hero-meteor-dy': `${(Math.sin(radians) * distance).toFixed(1)}px`,
      '--hero-meteor-duration': `${duration}s`,
      '--hero-meteor-delay': `${delay}s`,
    })
  },
)
