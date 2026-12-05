import './home-hero.sass'

import { type ComponentType, Fragment, useRef } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRightIcon,
  BrainIcon,
  BriefcaseIcon,
  BulbIcon,
  ChipIcon,
  CloudIcon,
  CrownIcon,
  ExternalIcon,
  MailIcon,
  ShieldCheckIcon,
  TargetIcon,
  UsersIcon,
} from '@landing/components/icons/icons'
import { CONTACT, HERO, type HeroIcon, PROFILES, TELEGRAM } from '@landing/content/home'

import { HeroSky } from './hero-sky'
import { useHeroParallax } from './use-hero-parallax'

const ICONS: Record<HeroIcon, ComponentType> = {
  brain: BrainIcon,
  bulb: BulbIcon,
  users: UsersIcon,
  target: TargetIcon,
  briefcase: BriefcaseIcon,
  cloud: CloudIcon,
  chip: ChipIcon,
  shield: ShieldCheckIcon,
}

const Accent = ({
  text,
}: {
  text: { before: string; accent: string; after: string }
}) => (
  <>
    {text.before}
    <span className="hero__accent">{text.accent}</span>
    {text.after}
  </>
)

export const HomeHero = () => {
  const heroRef = useRef<HTMLElement>(null)
  useHeroParallax(heroRef)

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-label={HERO.label}
      data-back-to-top-anchor="">
      <div className="hero__stage">
        <div className="hero__inner landing-column landing-column--max">
          <div className="hero__copy">
            <p className="hero__kicker">
              <CrownIcon />
              {HERO.kicker}
            </p>
            <div className="hero__heading">
              <h1 className="hero__title">
                <span className="hero__accent">{HERO.title.accent}</span>{' '}
                {HERO.title.rest}
              </h1>
              <p className="hero__tagline">
                <Accent text={HERO.tagline} />
              </p>
            </div>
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
            <div className="hero__meta">
              <p className="hero__status">
                <span
                  className="landing-status-dot"
                  aria-hidden="true"
                />
                {HERO.status}
              </p>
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
          </div>

          <ul className="hero-pillars">
            {HERO.pillars.map((pillar) => {
              const Icon = ICONS[pillar.icon]
              return (
                <li
                  key={pillar.title}
                  className="hero-pillars__item">
                  <span
                    className="hero-pillars__icon"
                    aria-hidden="true">
                    <Icon />
                  </span>
                  <p className="hero-pillars__title">{pillar.title}</p>
                  <p className="hero-pillars__body">{pillar.body}</p>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="hero__visual">
          <picture>
            {HERO.photo.sources.map((source) => (
              <source
                key={source.media}
                media={source.media}
                srcSet={source.srcSet}
                sizes={HERO.photo.sizes}
                width={source.width}
                height={source.height}
              />
            ))}
            <img
              className="hero__photo"
              src={HERO.photo.fallback.src}
              srcSet={HERO.photo.fallback.srcSet}
              sizes={HERO.photo.sizes}
              alt=""
              width={HERO.photo.fallback.width}
              height={HERO.photo.fallback.height}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <HeroSky />
        </div>
      </div>

      <div className="hero__footer landing-column landing-column--max">
        <p className="hero__motto">
          <span className="hero__motto-text">
            <span
              className="hero__quote"
              aria-hidden="true">
              &ldquo;
            </span>
            <Accent text={HERO.motto} />
            <span
              className="hero__quote"
              aria-hidden="true">
              &rdquo;
            </span>
          </span>
        </p>
        <h2 className="visually-hidden">{HERO.factsLabel}</h2>
        <dl className="hero-facts">
          {HERO.facts.map((fact) => {
            const Icon = ICONS[fact.icon]
            return (
              <div
                key={fact.term}
                className="hero-facts__item">
                <dt>
                  <span
                    className="hero-facts__icon"
                    aria-hidden="true">
                    <Icon />
                  </span>
                  {fact.term}
                </dt>
                <dd>
                  {fact.value.map((item, index) => (
                    <Fragment key={item}>
                      {index > 0 ? ' ' : null}
                      <span className="hero-facts__value">
                        {item}
                        {index < fact.value.length - 1 ? ' ·' : null}
                      </span>
                    </Fragment>
                  ))}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
