import './glitch-text.sass'

import { cx } from '@/shared/dom/style'

type GlitchTextProps = {
  text: string
  className?: string
}

export const GlitchText = ({ text, className }: GlitchTextProps) => (
  <span
    className={cx('glitch-text', className)}
    data-text={text}>
    {text}
  </span>
)
