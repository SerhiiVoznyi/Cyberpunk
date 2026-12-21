import { cssVars } from '@/shared/dom/style'

import { toPercent } from './map-layout'

/** Pins a tile to its board position. */
export const perkSlot = (node: { x: number; y: number }) => {
  const position = toPercent(node)
  return cssVars({ '--perk-x': position.x, '--perk-y': position.y })
}
