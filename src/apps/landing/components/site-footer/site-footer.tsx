import './site-footer.sass'
import './edition.sass'

import { Link } from 'react-router-dom'

import { PROFILE_FACTS } from '@/shared/profile'
import { FOOTER, PROFILES, TELEGRAM } from '@landing/content/home'

import { ArrowRightIcon, ExternalIcon, SendIcon } from '../icons/icons'
import { CopyEmail } from './copy-email'

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="site-footer__inner landing-column landing-column--max">
      <div className="site-footer__grid">
        <div className="site-footer__brand landing-reveal">
          <Link
            to="/"
            className="site-footer__name">
            {PROFILE_FACTS.name}
          </Link>
          <p className="site-footer__role">
            {PROFILE_FACTS.role} · {PROFILE_FACTS.location}
          </p>
          <p className="site-footer__tagline">{FOOTER.tagline}</p>
          <p className="site-footer__status">
            <span
              className="landing-status-dot"
              aria-hidden="true"
            />
            {FOOTER.status}
          </p>
        </div>

        <nav
          className="site-footer__column landing-reveal"
          aria-label={FOOTER.exploreLabel}>
          <p
            className="site-footer__label"
            aria-hidden="true">
            {FOOTER.exploreLabel}
          </p>
          <ul className="site-footer__list">
            {FOOTER.explore.map((item) => (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  className="site-footer__nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                className="site-footer__nav-link">
                Blog
              </Link>
            </li>
          </ul>
        </nav>

        <div
          className="site-footer__column landing-reveal"
          role="group"
          aria-label={FOOTER.connectLabel}>
          <p
            className="site-footer__label"
            aria-hidden="true">
            {FOOTER.connectLabel}
          </p>
          <ul className="site-footer__list">
            <li>
              <CopyEmail />
            </li>
            <li>
              <a
                href={TELEGRAM.href}
                className="site-footer__link"
                target="_blank"
                rel="noreferrer">
                <SendIcon />
                <span className="visually-hidden">{`${TELEGRAM.label} `}</span>
                {TELEGRAM.handle}
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            {PROFILES.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  className="site-footer__link"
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
    </div>

    <div className="edition">
      <div className="edition__field">
        <div
          className="edition__stamps"
          aria-hidden="true">
          {Object.entries(FOOTER.edition.stamps).map(([key, word]) => (
            <span
              key={key}
              className={`edition__stamp edition__stamp--${key}`}>
              {word}
            </span>
          ))}
        </div>
        <div className="edition__inner landing-column landing-column--max">
          <p
            className="edition__tag"
            aria-hidden="true">
            {FOOTER.edition.tag}
          </p>
          <p className="edition__lead">{FOOTER.edition.lead}</p>
          <p className="edition__body">{FOOTER.edition.body}</p>
          <a
            href="/cyberpunk"
            className="edition__cta">
            {FOOTER.edition.label}
            <ArrowRightIcon />
          </a>
        </div>
      </div>
      <div className="edition__bar">
        <p className="edition__legal landing-column landing-column--max">
          © {new Date().getFullYear()} {PROFILE_FACTS.name}
        </p>
      </div>
    </div>
  </footer>
)
