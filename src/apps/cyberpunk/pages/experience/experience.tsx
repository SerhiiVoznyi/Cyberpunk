import './experience.sass'
import './experience.mobile.sass'

import { Decal, DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES, SERPENT_DECAL } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import {
  ExperienceCareer,
  ExperienceImpact,
  ExperienceProjects,
  ExperienceStack,
} from './experience-sections'
import { EXPERIENCE_SHEETS } from './experience-sheets'

const TEXT = artbookMessages.get().experiencePage

export const ExperiencePage = () => (
  <Spread
    kind="split"
    block="experience"
    sheets={{
      label: TEXT.sheetsLabel,
      items: [
        { meta: EXPERIENCE_SHEETS.career, body: <ExperienceCareer /> },
        { meta: EXPERIENCE_SHEETS.projects, body: <ExperienceProjects /> },
        { meta: EXPERIENCE_SHEETS.impact, body: <ExperienceImpact /> },
        { meta: EXPERIENCE_SHEETS.stack, body: <ExperienceStack /> },
      ],
    }}
    desktop={{
      layers: (
        <>
          <Plate
            src={PLATES.serverHall}
            depth={DEPTH.sidePlate}
            region="right"
            glitch
            caption={TEXT.caption}
          />
          <Decal
            src={SERPENT_DECAL}
            className="experience__decal"
          />
        </>
      ),
      title: (
        <Layer
          depth={DEPTH.title}
          className="experience__title">
          <p className="spread-kicker">{TEXT.kicker(PROFILE.experience)}</p>
          <DisplayTitle
            lines={[TEXT.title]}
            size="lg"
            spreadHeading
          />
        </Layer>
      ),
      stack: { region: 'left' },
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
          lines={[TEXT.title]}
          kicker={PROFILE.experience}
        />
      ),
    }}
  />
)
