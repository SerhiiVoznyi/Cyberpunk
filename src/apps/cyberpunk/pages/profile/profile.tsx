import './profile.sass'
import './profile.mobile.sass'

import { Decal, DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES, SERPENT_DECAL } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { ProfileEducation, ProfileRole, ProfileSummary } from './profile-sections'
import { PROFILE_SHEETS } from './profile-sheets'

const TEXT = artbookMessages.get().profilePage

const backdrop = (
  <Plate
    src={PLATES.street}
    depth={DEPTH.backdrop}
    tone="dim"
  />
)

export const ProfilePage = () => (
  <Spread
    kind="art"
    block="profile"
    sheets={{
      label: TEXT.sheetsLabel,
      items: [
        { meta: PROFILE_SHEETS.summary, body: <ProfileSummary /> },
        { meta: PROFILE_SHEETS.role, body: <ProfileRole /> },
        { meta: PROFILE_SHEETS.education, body: <ProfileEducation /> },
      ],
    }}
    desktop={{
      layers: (
        <>
          {backdrop}
          <Plate
            src={PLATES.profileFigure}
            depth={DEPTH.title}
            region="figure"
            glitch
            caption={`${TEXT.subject} // ${PROFILE.name}`}
            className="profile__figure"
          />
          <Decal
            src={SERPENT_DECAL}
            className="profile__decal"
            rotate={14}
          />
        </>
      ),
      title: (
        <Layer
          depth={DEPTH.title}
          className="profile__title">
          <p className="spread-kicker">
            {TEXT.subjectFile} // {PROFILE.handle}
          </p>
          <DisplayTitle
            lines={[TEXT.title]}
            size="lg"
            spreadHeading
          />
        </Layer>
      ),
      stack: { className: 'profile__stack' },
    }}
    phone={{
      layers: backdrop,
      title: (
        <MobileHeader
          lines={[TEXT.title]}
          kicker={PROFILE.handle}
        />
      ),
    }}
  />
)
