import './contact.sass'
import './contact.mobile.sass'

import { Decal, DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES, SERPENT_DECAL } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { ContactChannels, ContactSignal } from './contact-sections'
import { CONTACT_SHEETS } from './contact-sheets'

const TEXT = artbookMessages.get().contactPage

export const ContactPage = () => (
  <Spread
    kind="split"
    block="contact"
    sheets={{
      label: TEXT.sheetsLabel,
      items: [
        { meta: CONTACT_SHEETS.channels, body: <ContactChannels /> },
        { meta: CONTACT_SHEETS.signal, body: <ContactSignal /> },
      ],
    }}
    desktop={{
      layers: (
        <>
          <Plate
            src={PLATES.street}
            depth={DEPTH.sidePlate}
            region="right"
            glitch
            caption={`${TEXT.relay} // ${PROFILE.location}`}
          />
          <Decal
            src={SERPENT_DECAL}
            className="contact__decal"
            rotate={10}
          />
        </>
      ),
      title: (
        <Layer
          depth={DEPTH.title}
          className="contact__title">
          <p className="spread-kicker">{TEXT.kicker}</p>
          <DisplayTitle
            lines={[TEXT.title]}
            spreadHeading
          />
        </Layer>
      ),
      stack: { region: 'left' },
    }}
    phone={{
      layers: (
        <Plate
          src={PLATES.street}
          depth={DEPTH.backdrop}
          tone="dim"
        />
      ),
      title: (
        <MobileHeader
          lines={[TEXT.title]}
          kicker={TEXT.openChannel}
        />
      ),
    }}
  />
)
