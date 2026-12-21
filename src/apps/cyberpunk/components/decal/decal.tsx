import './decal.sass'

import { cssVars, cx } from '@/shared/dom/style'
import { DEPTH } from '@cyberpunk/constants/depth'

type DecalProps = {
  src: string
  rotate?: number
  className?: string
}

/** Art stuck in front of the front sheet. */
export const Decal = ({ src, rotate = -8, className }: DecalProps) => (
  <img
    src={src}
    alt=""
    aria-hidden="true"
    draggable={false}
    className={cx('decal', 'layer', className)}
    style={cssVars({ '--layer-depth': DEPTH.decal, '--decal-rotate': `${rotate}deg` })}
  />
)
