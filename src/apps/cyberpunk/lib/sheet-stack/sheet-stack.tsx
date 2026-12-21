import { type ReactNode, useRef } from 'react'

import { cssVars, cx } from '@/shared/dom/style'

import { useReader } from '../reader'
import { useSheetStack } from './sheet-stack-context'
import { useScrollDepth } from './use-scroll-depth'
import { useSwipeDepth } from './use-swipe-depth'

type SheetRegion = 'full' | 'left' | 'right' | 'map'

export type SheetStackProps = {
  label: string
  region?: SheetRegion
  scrollDepth?: boolean
  className?: string
  children: ReactNode
}

export const SheetStack = ({
  label,
  region = 'full',
  scrollDepth = true,
  className,
  children,
}: SheetStackProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const { order, advance } = useSheetStack()
  const { isPhone } = useReader()
  useScrollDepth(ref, advance, scrollDepth && order.length > 1)
  useSwipeDepth(ref, advance, isPhone && order.length > 1)

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cx('sheet-stack', `sheet-stack--${region}`, className)}
      style={cssVars({ '--sheet-count': order.length })}>
      {children}
    </div>
  )
}
