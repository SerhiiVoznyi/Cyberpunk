import {
  HERO_NIGHT,
  heroNightFile,
  SCENE_SIZE,
  SCENE_SRC_MAX_WIDTH,
  sceneFile,
} from '@landing/constants/assets'

/** A responsive image: what `SceneImage` and `<source>` need. */
export type SceneArt = { src: string; srcSet?: string; width: number; height: number }

/** A home section's 16:9 night scene at the given widths. */
export const sectionArt = (group: string, id: string, widths: readonly number[]) => {
  const sorted = [...widths].sort((a, b) => a - b)
  return {
    src: sceneFile(
      group,
      id,
      sorted.filter((width) => width <= SCENE_SRC_MAX_WIDTH).at(-1) ?? sorted[0],
    ),
    srcSet: sorted.map((width) => `${sceneFile(group, id, width)} ${width}w`).join(', '),
    ...SCENE_SIZE,
  }
}

export type SectionArt = ReturnType<typeof sectionArt>

const nightImage = ({
  variant,
  width,
  height,
  extra,
}: (typeof HERO_NIGHT)['fallback']) => ({
  src: heroNightFile(variant, extra),
  srcSet: `${heroNightFile(variant, extra)} ${extra}w, ${heroNightFile(variant, width)} ${width}w`,
  width,
  height,
})

/** The hero photo: one `<source>` per breakpoint and the phone image as the fallback. */
export const HERO_PHOTO = {
  sources: HERO_NIGHT.sources.map(({ media, ...variant }) => ({
    media,
    ...nightImage(variant),
  })),
  fallback: nightImage(HERO_NIGHT.fallback),
}

/** A CSS `image-set()` from a scene's `srcSet`, its narrowest width as 1x. */
export const imageSet = ({ srcSet }: SectionArt) => {
  const candidates = srcSet.split(', ').map((candidate) => {
    const [url, width] = candidate.split(' ')
    return { url, width: Number.parseInt(width, 10) }
  })
  const base = Math.min(...candidates.map(({ width }) => width))
  return `image-set(${candidates.map(({ url, width }) => `url("${url}") ${width / base}x`).join(', ')})`
}
