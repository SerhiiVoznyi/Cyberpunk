import './netwatch.sass'
import './netwatch.mobile.sass'

import type { CSSVars } from '@cyberpunk/lib/cx'
import { Plate, SheetScene } from '@cyberpunk/lib/sheet-stack'

import { NetwatchSurveillance, NetwatchWarning } from './netwatch-sections'

export const NetwatchMobile = () => (
  <SheetScene
    kind="art"
    className="netwatch netwatch-m">
    <Plate
      src="/assets/art/blackwall-wall.webp"
      depth={3}
      className="netwatch__plate"
    />
    <div
      className="layer netwatch__surveil-layer"
      style={{ '--layer-depth': 1.5 } as CSSVars}>
      <NetwatchSurveillance />
    </div>
    <div
      className="netwatch__panel layer"
      style={{ '--layer-depth': 0 } as CSSVars}>
      <NetwatchWarning />
    </div>
  </SheetScene>
)
