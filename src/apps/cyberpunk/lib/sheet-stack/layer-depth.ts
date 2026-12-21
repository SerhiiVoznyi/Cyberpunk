import { cssVars } from '@/shared/dom/style'

/** The depth style of a layer: `--layer-depth`, from which CSS derives its place in the scene. */
export const layerDepth = (depth: number) => cssVars({ '--layer-depth': depth })
