import './breach.sass'
import './breach.mobile.sass'

import { useCallback } from 'react'

import { DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { BREACH_COPY } from '@cyberpunk/content/breach'
import { entrySlugOf, spreadAt } from '@cyberpunk/content/spreads'
import { BreachGameProvider, BreachProtocol } from '@cyberpunk/lib/breach'
import { useBreachGate } from '@cyberpunk/lib/reader'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { BreachManual } from './breach-sections'
import { BREACH_SHEETS } from './breach-sheets'

/** What the riddle stands in front of, for the kicker: a chapter, or an entry of the Journal. */
const targetLabel = (pathname: string) =>
  entrySlugOf(pathname) !== null
    ? BREACH_COPY.entryTarget
    : (spreadAt(pathname)?.label ?? BREACH_COPY.unknownTarget)

type BreachPageProps = {
  /** The protected-route rule this riddle opens. */
  rule: string
  /** The locked location, which the riddle stands in for. */
  pathname: string
}

export const BreachPage = ({ rule, pathname }: BreachPageProps) => {
  const { unlock } = useBreachGate()
  const onSolved = useCallback(() => unlock(rule), [unlock, rule])
  const target = targetLabel(pathname)

  return (
    <Spread
      kind="split"
      block="breach"
      // The run lives above the stack, which unmounts its stacked sheets' bodies.
      wrap={(content) => (
        <BreachGameProvider
          seed={rule}
          onSolved={onSolved}>
          {content}
        </BreachGameProvider>
      )}
      sheets={{
        label: BREACH_COPY.sheetsLabel,
        items: [
          { meta: BREACH_SHEETS.protocol, body: <BreachProtocol /> },
          { meta: BREACH_SHEETS.manual, body: <BreachManual /> },
        ],
      }}
      desktop={{
        layers: (
          <Plate
            src={PLATES.serverHall}
            depth={DEPTH.sidePlate}
            region="right"
            tone="mono"
            glitch
            caption={BREACH_COPY.caption}
          />
        ),
        title: (
          <Layer
            depth={DEPTH.title}
            className="breach__title">
            <p className="spread-kicker spread-kicker--red">
              {BREACH_COPY.ice} <span aria-hidden="true">//</span> {target}
            </p>
            <DisplayTitle
              lines={[BREACH_COPY.title]}
              spreadHeading
            />
          </Layer>
        ),
        stack: { region: 'left', scrollDepth: false },
      }}
      phone={{
        layers: (
          <Plate
            src={PLATES.serverHall}
            depth={DEPTH.backdrop}
            tone="dim"
          />
        ),
        title: (
          <MobileHeader
            lines={[BREACH_COPY.title]}
            kicker={`${BREACH_COPY.ice} // ${target}`}
          />
        ),
        stack: { scrollDepth: false },
      }}
    />
  )
}
