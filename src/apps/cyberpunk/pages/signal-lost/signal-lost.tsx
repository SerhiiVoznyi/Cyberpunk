import './signal-lost.sass'
import './signal-lost.mobile.sass'

import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

import { BackToMap, CyanPill, GlitchText, HazardRule, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { MAP_PATH } from '@cyberpunk/constants/routes'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

/** The not-found panel; `back` is the way out, which differs per layout. */
const Panel = ({ back }: { back: ReactNode }) => {
  const { pathname } = useLocation()
  return (
    <Layer
      depth={DEPTH.panel}
      className="signal-lost__panel">
      <p className="spread-kicker spread-kicker--red">Error 404 // spread not found</p>
      <h1
        className="signal-lost__title"
        tabIndex={-1}
        data-spread-heading="">
        <GlitchText text="Signal" /> <GlitchText text="lost" />
      </h1>
      <HazardRule tone="red" />
      <p className="signal-lost__detail">
        Nothing is filed at <code>{pathname}</code>. The page may have moved, or the link
        was mistyped.
      </p>
      {back}
    </Layer>
  )
}

const plate = (glitch: boolean) => (
  <Plate
    src={PLATES.night}
    depth={DEPTH.backdrop}
    tone="mono"
    glitch={glitch}
    className="signal-lost__plate"
  />
)

export const SignalLostPage = () => (
  <Spread
    kind="art"
    block="signal-lost"
    desktop={{
      overlay: null,
      layers: plate(true),
      title: <Panel back={<BackToMap />} />,
    }}
    phone={{
      layers: plate(false),
      title: (
        <Panel
          back={
            <CyanPill
              to={MAP_PATH}
              icon="la-map-marked-alt"
              tone="yellow">
              Back to map
            </CyanPill>
          }
        />
      ),
    }}
  />
)
