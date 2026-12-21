import './halftone-overlay.sass'

import { cx } from '@/shared/dom/style'

type HalftoneOverlayProps = {
  className?: string
}

export const HalftoneOverlay = ({ className }: HalftoneOverlayProps) => (
  <div
    className={cx('halftone-overlay', 'halftone-overlay--ink', className)}
    aria-hidden="true"
  />
)
