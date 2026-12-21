// Image and font files. Scene widths must match what the scripts render: scripts/section-art.mjs,
// scripts/services-art.mjs, scripts/hero-image.mjs and scripts/post-art.mjs.

export const FONT_LATIN =
  '/assets/fonts/plus-jakarta-sans/plus-jakarta-sans-latin-wght-normal.woff2'

/** A home section's 16:9 night scene at one width. */
export const sceneFile = (group: string, id: string, width: number) =>
  `/assets/brand/${group}-${id}-${width}.webp`

/** Every section scene is rendered from a 1920×1080 source. */
export const SCENE_SIZE = { width: 1920, height: 1080 } as const

/** A scene's `src` is its largest width up to this. */
export const SCENE_SRC_MAX_WIDTH = 1280

/** Rendered widths per scene group. */
export const SCENE_WIDTHS = {
  facts: [960, 640],
  proof: [960, 1280, 1920],
  services: [960, 1280, 1920],
  work: [640, 960, 1280, 1920],
  approach: [640, 960],
  contact: [960, 1280, 1920],
} as const

/** `sizes` for each scene, from the layout it fills. */
export const SCENE_SIZES = {
  hero: '100vw',
  proof: '100vw',
  /** The panel is at most the 72rem column; below that it spans the viewport less the gutters. */
  services: '(min-width: 1248px) 72rem, 94vw',
  /** The featured card spans the 72rem column; compact cards take half of it from 768px. */
  workFeatured: '(min-width: 1248px) 72rem, 94vw',
  workCompact: '(min-width: 1248px) 36rem, (min-width: 768px) 47vw, 94vw',
  /** Four cards in a row from 1024px (each about a quarter of the 72rem column), two from 768px. */
  approach:
    '(min-width: 1248px) 18rem, (min-width: 1024px) 24vw, (min-width: 768px) 47vw, 94vw',
  contact: '100vw',
} as const

/** The hero's night photo at one width; each breakpoint has its own composition. */
export const heroNightFile = (variant: string, width: number) =>
  `/assets/brand/hero-night-${variant}-${width}.webp`

type HeroNightVariant = {
  variant: string
  width: number
  height: number
  /** A smaller width offered beside the full one. */
  extra: number
}

/** The hero photo per breakpoint, widest first; the phone composition is the fallback. */
export const HERO_NIGHT: {
  sources: readonly (HeroNightVariant & { media: string })[]
  fallback: HeroNightVariant
} = {
  sources: [
    {
      media: '(min-width: 1920px)',
      variant: 'desktop',
      width: 3840,
      height: 2160,
      extra: 2560,
    },
    {
      media: '(min-width: 1180px)',
      variant: 'laptop',
      width: 2560,
      height: 1440,
      extra: 1600,
    },
    {
      media: '(min-width: 768px)',
      variant: 'tablet',
      width: 2048,
      height: 1536,
      extra: 1280,
    },
  ],
  fallback: { variant: 'phone', width: 1440, height: 2560, extra: 960 },
}

/** A post's `listCover` scene (scripts/post-art.mjs). */
export const LIST_COVER_SIZE = { width: 960, height: 540 } as const
