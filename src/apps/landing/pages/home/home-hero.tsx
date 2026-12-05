import './home-hero.sass'

import { Fragment } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRightIcon,
  CheckIcon,
  ExternalIcon,
  MailIcon,
} from '@landing/components/icons/icons'
import { CONTACT, HERO, PROFILES, TELEGRAM } from '@landing/content/home'

export const HomeHero = () => (
  <section
    className="hero"
    aria-labelledby="hero-title"
    data-back-to-top-anchor="">
    <div className="hero__inner landing-column landing-column--max">
      <div className="hero__copy">
        <p className="hero__kicker">{HERO.kicker}</p>
        <h1
          id="hero-title"
          className="hero__title">
          {HERO.headline}
        </h1>
        <p className="hero__pitch">{HERO.pitch}</p>
        <div className="hero__actions">
          <a
            href={CONTACT.href}
            className="landing-button landing-button--primary">
            <MailIcon />
            {CONTACT.label}
          </a>
          <Link
            to={{ pathname: '/', hash: `#${HERO.secondary.id}` }}
            className="landing-button landing-button--secondary">
            {HERO.secondary.label}
            <ArrowRightIcon />
          </Link>
        </div>
        <ul className="hero__profiles">
          {[...PROFILES, TELEGRAM].map((profile) => (
            <li key={profile.label}>
              <a
                href={profile.href}
                className="hero__profile"
                target="_blank"
                rel="noreferrer">
                {profile.label}
                <ExternalIcon />
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="hero-panel"
        role="group"
        aria-labelledby="hero-panel-title">
        <p className="hero-panel__status">
          <span
            className="landing-status-dot"
            aria-hidden="true"
          />
          {HERO.panel.status}
        </p>
        <h2
          id="hero-panel-title"
          className="hero-panel__label">
          {HERO.panel.label}
        </h2>
        <dl className="hero-panel__facts">
          {HERO.panel.rows.map((row) => (
            <div
              key={row.term}
              className="hero-panel__row">
              <dt>{row.term}</dt>
              <dd>
                {row.value.map((item, index) => (
                  <Fragment key={item}>
                    {index > 0 ? ' · ' : null}
                    <span className="hero-panel__item">{item}</span>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="hero-panel__label">{HERO.panel.credentialsLabel}</h3>
        <ul className="hero-panel__credentials">
          {HERO.panel.credentials.map((credential) => (
            <li key={credential}>
              <CheckIcon />
              {credential}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
