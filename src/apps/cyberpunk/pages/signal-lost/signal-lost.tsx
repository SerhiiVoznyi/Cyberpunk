import './signal-lost.sass'
import './signal-lost.mobile.sass'

import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

import { BackToMap, CyanPill, GlitchText, HazardRule, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { MAP_PATH } from '@cyberpunk/constants/routes'
import { CHROME } from '@cyberpunk/content/chrome'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().signalLost

/** The not-found panel; `back` is the way out, which differs per layout. */
const Panel = ({ back }: { back: ReactNode }) => {
  const { pathname } = useLocation()
  return (
    <Layer
      depth={DEPTH.panel}
      className="signal-lost__panel">
      <p className="spread-kicker spread-kicker--red">{TEXT.kicker}</p>
      <h1
        className="signal-lost__title"
        tabIndex={-1}
        data-spread-heading="">
        <GlitchText text={TEXT.title[0]} /> <GlitchText text={TEXT.title[1]} />
      </h1>
      <HazardRule tone="red" />
      <p className="signal-lost__detail">
        {TEXT.before}
        <code>{pathname}</code>
        {TEXT.after}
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
              {CHROME.backToMap}
            </CyanPill>
          }
        />
      ),
    }}
  />
)
