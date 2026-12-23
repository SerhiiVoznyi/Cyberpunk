import './map.sass'
import './map.mobile.sass'

import { DisplayTitle, HazardRule, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { MAP_PLATE_FOCUS } from '@cyberpunk/constants/map'
import { PROFILE } from '@cyberpunk/content/profile'
import { CHAPTERS, formatSpreadNumber, SPREADS } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { BRIEFINGS } from '../briefings'
import { MapBackdrop } from './map-backdrop'
import { ChapterBriefing } from './map-sections'
import { SkillTree } from './skill-tree'

const TEXT = artbookMessages.get().map

// One briefing sheet per chapter; the board on desktop promotes the chapter it is aimed at.
const briefings = () =>
  CHAPTERS.map((chapter, index) => ({
    meta: {
      id: chapter.id,
      index: index + 1,
      title: chapter.label,
      teaser: chapter.teaser,
      treatment: 'ink' as const,
      edge: 'notched' as const,
    },
    body: (
      <ChapterBriefing chapter={chapter}>{BRIEFINGS[chapter.id]?.()}</ChapterBriefing>
    ),
    aside: <>{TEXT.spread(formatSpreadNumber(SPREADS.indexOf(chapter)))}</>,
  }))

export const MapPage = () => (
  <Spread
    kind="map"
    block="map"
    sheets={{ label: TEXT.sheetsLabel, items: briefings() }}
    desktop={{
      overlay: null,
      layers: (
        <Plate
          src={PLATES.map}
          focus={MAP_PLATE_FOCUS}
          depth={DEPTH.backdrop}
          glitch
          className="map__plate">
          <MapBackdrop />
          <span
            className="map__shade"
            aria-hidden="true"
          />
          <SkillTree />
        </Plate>
      ),
      title: (
        <Layer
          depth={DEPTH.title}
          className="map__title">
          <p className="spread-kicker">
            {TEXT.nightFile} // {PROFILE.location}</p>
          <DisplayTitle
            lines={[PROFILE.firstName, PROFILE.lastName]}
            size="lg"
            spreadHeading
          />
          <HazardRule className="map__rule" />
          <p className="map__role">
            {PROFILE.role}
            <br />
            {PROFILE.title}
          </p>
        </Layer>
      ),
      stack: { region: 'map' },
    }}
    // The website map lives in the navigation drawer on phones, so the board is not drawn here.
    phone={{
      layers: (
        <Plate
          src={PLATES.map}
          focus={MAP_PLATE_FOCUS}
          depth={DEPTH.backdrop}
          tone="dim"
        />
      ),
      title: (
        <MobileHeader
          lines={[PROFILE.name]}
          kicker={PROFILE.role}
        />
      ),
    }}
  />
)
