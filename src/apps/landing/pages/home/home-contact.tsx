import './home-contact.sass'

import { useRef } from 'react'

import { ExternalLink } from '@landing/components/external-link/external-link'
import { ExternalIcon, MailIcon, SendIcon } from '@landing/components/icons/icons'
import { SceneImage } from '@landing/components/scene-image/scene-image'
import { StatusLine } from '@landing/components/status-line/status-line'
import { SCENE_SIZES } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { CONTACT, CONTACT_BAND, PROFILES, TELEGRAM } from '@landing/content/home'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'

/**
 * The closing call to action on the navy band over a night horizon, where a glowing envelope sends a
 * beam to the left. The copy and the frosted actions panel enter one after another.
 */
export const HomeContact = () => {
  const inner = useRef<HTMLDivElement>(null)
  const entrance = useEntrance(inner)

  return (
    <HomeSection
      id={SECTIONS.contact}
      className="contact landing-band">
      <div
        className="contact__scene"
        aria-hidden="true">
        <div className="contact__frame">
          <SceneImage
            art={CONTACT_BAND.art}
            sizes={SCENE_SIZES.contact}
          />
          <span className="contact__beam" />
        </div>
      </div>
      <div
        ref={inner}
        className="contact__inner landing-column landing-column--max"
        data-inview={entrance}>
        <div className="contact__copy">
          <SectionHead
            id={SECTIONS.contact}
            kicker={CONTACT_BAND.kicker}
            title={CONTACT_BAND.title}
          />
          <p className="contact__statement">{CONTACT_BAND.statement}</p>
          <p className="contact__invitation">{CONTACT_BAND.invitation}</p>
        </div>
        <div className="contact__actions">
          <StatusLine className="contact__status" />
          <a
            href={CONTACT.href}
            className="landing-button landing-button--primary">
            <MailIcon />
            {CONTACT.label}
          </a>
          <ExternalLink
            href={TELEGRAM.href}
            className="landing-button landing-button--on-band">
            <SendIcon />
            {TELEGRAM.action}
          </ExternalLink>
          <div className="contact__profiles">
            {PROFILES.map((profile) => (
              <ExternalLink
                key={profile.label}
                href={profile.href}
                className="landing-button landing-button--on-band">
                {profile.label}
                <ExternalIcon />
              </ExternalLink>
            ))}
          </div>
          <p className="contact__email">
            {CONTACT_BAND.emailLead} <a href={CONTACT.href}>{CONTACT.address}</a>
          </p>
        </div>
      </div>
    </HomeSection>
  )
}
