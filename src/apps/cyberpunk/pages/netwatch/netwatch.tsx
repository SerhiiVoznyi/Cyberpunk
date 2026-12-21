import './netwatch.sass'
import './netwatch.mobile.sass'

import { Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { NetwatchSurveillance, NetwatchWarning } from './netwatch-sections'

const layers = (glitch: boolean) => (
  <>
    <Plate
      src={PLATES.blackwall}
      depth={DEPTH.backdrop}
      glitch={glitch}
      className="netwatch__plate"
    />
    <Layer
      depth={DEPTH.surveillance}
      className="netwatch__surveil-layer">
      <NetwatchSurveillance />
    </Layer>
  </>
)

const panel = (
  <Layer
    depth={DEPTH.panel}
    className="netwatch__panel">
    <NetwatchWarning />
  </Layer>
)

export const NetwatchPage = () => (
  <Spread
    kind="art"
    block="netwatch"
    desktop={{ overlay: null, layers: layers(true), title: panel }}
    phone={{ layers: layers(false), title: panel }}
  />
)
