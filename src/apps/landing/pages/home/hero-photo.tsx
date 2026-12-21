import { SCENE_SIZES } from '@landing/constants/assets'
import { HERO_PHOTO } from '@landing/lib/media/scene-art'

import { HeroSky } from './hero-sky'

/** The night photo behind the hero, art-directed per breakpoint, with the code-drawn sky over it. */
export const HeroPhoto = () => (
  <div className="hero__visual">
    <picture>
      {HERO_PHOTO.sources.map((source) => (
        <source
          key={source.media}
          media={source.media}
          srcSet={source.srcSet}
          sizes={SCENE_SIZES.hero}
          width={source.width}
          height={source.height}
        />
      ))}
      <img
        className="hero__photo"
        src={HERO_PHOTO.fallback.src}
        srcSet={HERO_PHOTO.fallback.srcSet}
        sizes={SCENE_SIZES.hero}
        alt=""
        width={HERO_PHOTO.fallback.width}
        height={HERO_PHOTO.fallback.height}
        decoding="async"
        fetchPriority="high"
      />
    </picture>
    <HeroSky />
  </div>
)
