import './home-contact.sass'

import { useRef } from 'react'

import { ExternalIcon, MailIcon, SendIcon } from '@landing/components/icons/icons'
import {
  CONTACT,
  CONTACT_BAND,
  PROFILES,
  SECTIONS,
  TELEGRAM,
} from '@landing/content/home'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { SectionHead } from './section-head'

/**
 * The closing call to action on the navy band over a night horizon, where a glowing envelope sends a
 * beam to the left. The copy and the frosted actions panel enter one after another.
 */
export const HomeContact = () => {
  const inner = useRef<HTMLDivElement>(null)
  const entrance = useEntrance(inner)

  return (
    <section
      id={SECTIONS.contact}
      className="contact landing-band landing-section"
      aria-labelledby={`${SECTIONS.contact}-title`}>
      <div
        className="contact__scene"
        aria-hidden="true">
        <div className="contact__frame">
          <img
            src={CONTACT_BAND.art.src}
            srcSet={CONTACT_BAND.art.srcSet}
            sizes={CONTACT_BAND.artSizes}
            alt=""
            width={CONTACT_BAND.art.width}
            height={CONTACT_BAND.art.height}
            loading="lazy"
            decoding="async"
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
          <p className="contact__status">
            <span
              className="landing-status-dot"
              aria-hidden="true"
            />
            {CONTACT_BAND.status}
          </p>
          <a
            href={CONTACT.href}
            className="landing-button landing-button--primary">
            <MailIcon />
            {CONTACT.label}
          </a>
          <a
            href={TELEGRAM.href}
            className="landing-button landing-button--on-band"
            target="_blank"
            rel="noreferrer">
            <SendIcon />
            {TELEGRAM.action}
            <span className="visually-hidden">(opens in a new tab)</span>
          </a>
          <div className="contact__profiles">
            {PROFILES.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                className="landing-button landing-button--on-band"
                target="_blank"
                rel="noreferrer">
                {profile.label}
                <ExternalIcon />
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            ))}
          </div>
          <p className="contact__email">
            {CONTACT_BAND.emailLead} <a href={CONTACT.href}>{CONTACT.address}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
