import type { ImgHTMLAttributes } from 'react'

import type { SceneArt } from '@landing/lib/media/scene-art'

type SceneImageProps = {
  art: SceneArt
  sizes?: string
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes' | 'alt'>

/** A decorative scene image: no alt text, loaded lazily off the critical path. */
export const SceneImage = ({ art, sizes, ...rest }: SceneImageProps) => (
  <img
    src={art.src}
    srcSet={art.srcSet}
    sizes={sizes}
    alt=""
    width={art.width}
    height={art.height}
    loading="lazy"
    decoding="async"
    {...rest}
  />
)
