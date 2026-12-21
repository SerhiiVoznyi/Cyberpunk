import type { ReactNode } from 'react'

import { cx } from '@/shared/dom/style'

import { layerDepth } from './layer-depth'

type LayerProps = {
  /** `--layer-depth`; CSS derives the layer's place in the scene from it. */
  depth: number
  className?: string
  children: ReactNode
}

/** An ad-hoc layer of a spread, such as the title block, at one depth. */
export const Layer = ({ depth, className, children }: LayerProps) => (
  <div
    className={cx(className, 'layer')}
    style={layerDepth(depth)}>
    {children}
  </div>
)
