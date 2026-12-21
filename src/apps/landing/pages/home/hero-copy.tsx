import { Link } from 'react-router-dom'

import { ExternalLink } from '@landing/components/external-link/external-link'
import {
  ArrowRightIcon,
  CompassStarIcon,
  ExternalIcon,
} from '@landing/components/icons/icons'
import { StatusLine } from '@landing/components/status-line/status-line'
import { sectionLink } from '@landing/constants/routes'
import { HERO, PROFILES, TELEGRAM } from '@landing/content/home'

import { HeroAccent } from './hero-accent'

/** The hero's text column: kicker, title, pitch, the call to action, status and profiles. */
export const HeroCopy = () => (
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
        <span className="hero__accent">{HERO.title.accent}</span> {HERO.title.rest}
      </h1>
      <p className="hero__tagline">
        <HeroAccent text={HERO.tagline} />
      </p>
    </div>
    <p className="hero__pitch">{HERO.pitch}</p>
    <div className="hero__actions">
      <Link
        to={sectionLink(HERO.action.id)}
        className="landing-button landing-button--primary">
        {HERO.action.label}
        <ArrowRightIcon />
      </Link>
    </div>
    <div className="hero__meta">
      <StatusLine className="hero__status" />
      <ul className="hero__profiles">
        {[...PROFILES, TELEGRAM].map((profile) => (
          <li key={profile.label}>
            <ExternalLink
              href={profile.href}
              className="hero__profile">
              {profile.label}
              <ExternalIcon />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
