import './sticker.sass'

import { cssVars, cx } from '@/shared/dom/style'

type StickerProps = {
  src: string
  rotate?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/** A sticker floated into sheet text, which wraps around it. */
export const Sticker = ({ src, rotate = 6, size = 'md', className }: StickerProps) => (
  <img
    src={src}
    alt=""
    aria-hidden="true"
    draggable={false}
    loading="lazy"
    decoding="async"
    className={cx('sticker', `sticker--${size}`, 'sticker--float', className)}
    style={cssVars({ '--sticker-rotate': `${rotate}deg` })}
  />
)
