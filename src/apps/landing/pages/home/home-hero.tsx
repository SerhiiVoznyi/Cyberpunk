import './home-hero.sass'

import { type ComponentType, type CSSProperties, useRef } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRightIcon,
  AwardIcon,
  BadgeCheckIcon,
  BankIcon,
  BrainIcon,
  BriefcaseIcon,
  BuildingIcon,
  BulbIcon,
  ChipIcon,
  CloudIcon,
  CodeIcon,
  CompassStarIcon,
  CursorIcon,
  ExternalIcon,
  PieIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TargetIcon,
  TerminalIcon,
  TrendIcon,
  UserCheckIcon,
  UsersIcon,
} from '@landing/components/icons/icons'
import {
  HERO,
  type HeroIcon,
  PROFILES,
  type SectionArt,
  SECTIONS,
  TELEGRAM,
} from '@landing/content/home'
import { useEntrance } from '@landing/lib/motion/use-entrance'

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
  trend: TrendIcon,
  bank: BankIcon,
  pie: PieIcon,
  building: BuildingIcon,
  sparkle: SparkleIcon,
  terminal: TerminalIcon,
  code: CodeIcon,
  cursor: CursorIcon,
  award: AwardIcon,
  userCheck: UserCheckIcon,
  badge: BadgeCheckIcon,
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

/** A CSS `image-set()` from a scene's `srcSet`, its narrowest width as 1x. */
const imageSet = ({ srcSet }: SectionArt) => {
  const candidates = srcSet.split(', ').map((candidate) => {
    const [url, width] = candidate.split(' ')
    return { url, width: Number.parseInt(width, 10) }
  })
  const base = Math.min(...candidates.map(({ width }) => width))
  return `image-set(${candidates.map(({ url, width }) => `url("${url}") ${width / base}x`).join(', ')})`
}

export const HomeHero = () => {
  const heroRef = useRef<HTMLElement>(null)
  useHeroParallax(heroRef)
  const factsRef = useRef<HTMLUListElement>(null)
  const factsEntrance = useEntrance(factsRef)

  return (
    <section
      ref={heroRef}
      id={SECTIONS.hero}
      className="hero"
      aria-label={HERO.label}
      data-back-to-top-anchor="">
      <div className="hero__stage">
        <div className="hero__inner landing-column landing-column--max">
          <div className="hero__copy">
            <p className="hero__kicker">
              <CompassStarIcon />
              {HERO.kicker}
            </p>
            <div className="hero__heading">
              <h1
                className="hero__title"
                tabIndex={-1}
                data-section-heading>
                <span className="hero__accent">{HERO.title.accent}</span>{' '}
                {HERO.title.rest}
              </h1>
              <p className="hero__tagline">
                <Accent text={HERO.tagline} />
              </p>
            </div>
            <p className="hero__pitch">{HERO.pitch}</p>
            <div className="hero__actions">
              <Link
                to={{ pathname: '/', hash: `#${HERO.action.id}` }}
                className="landing-button landing-button--primary">
                {HERO.action.label}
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
        <ul
          ref={factsRef}
          className="hero-facts"
          data-inview={factsEntrance}>
          {HERO.facts.map((fact, index) => {
            const Icon = ICONS[fact.icon]
            return (
              <li
                key={fact.id}
                className="hero-facts__card"
                style={{ '--i': index, '--hero-facts-art': imageSet(fact.art) } as CSSProperties}>
                <div className="hero-facts__glass">
                  <h3 className="hero-facts__title">
                    <span className="hero-facts__term">
                      <Icon />
                      {fact.term}
                    </span>{' '}
                    <span className="hero-facts__headline">{fact.headline}</span>
                  </h3>
                  <ul className="hero-facts__list">
                    {fact.items.map((item) => {
                      const ItemIcon = ICONS[item.icon]
                      return (
                        <li
                          key={item.label}
                          className="hero-facts__row">
                          <ItemIcon />
                          <span className="hero-facts__label">{item.label}</span>
                          {item.detail ? (
                            <span className="hero-facts__detail">{item.detail}</span>
                          ) : null}
                          {item.meter === undefined ? null : (
                            <span
                              className="hero-facts__meter"
                              style={{ '--meter': item.meter } as CSSProperties}
                              aria-hidden="true"
                            />
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
