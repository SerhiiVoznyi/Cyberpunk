import './site-footer.sass'

import { useRef } from 'react'
import { Link } from 'react-router-dom'

import { BLOG_PATH } from '@/shared/constants/routes'
import { PROFILE_FACTS } from '@/shared/profile'
import { sectionLink } from '@landing/constants/routes'
import { FOOTER, PROFILES, TELEGRAM } from '@landing/content/home'
import { stagger } from '@landing/lib/motion/stagger'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { ExternalLink } from '../external-link/external-link'
import { ExternalIcon, SendIcon } from '../icons/icons'
import { StatusLine } from '../status-line/status-line'
import { Wordmark } from '../wordmark/wordmark'
import { CopyEmail } from './copy-email'
import { EditionStrip } from './edition-strip'

export const SiteFooter = () => {
  const inner = useRef<HTMLDivElement>(null)
  const entrance = useEntrance(inner)

  return (
    <footer className="site-footer">
      <div
        ref={inner}
        className="site-footer__inner landing-column landing-column--max"
        data-inview={entrance}>
        <div className="site-footer__grid">
          <div
            className="site-footer__brand"
            style={stagger(0)}>
            <Wordmark block="site-footer" />
            <p className="site-footer__role">
              {PROFILE_FACTS.role} · {PROFILE_FACTS.location}
            </p>
            <p className="site-footer__tagline">{FOOTER.tagline}</p>
            <StatusLine
              className="site-footer__status"
              dotClassName="site-footer__dot"
            />
          </div>

          <nav
            className="site-footer__column"
            aria-label={FOOTER.exploreLabel}
            style={stagger(1)}>
            <p
              className="site-footer__label"
              aria-hidden="true">
              {FOOTER.exploreLabel}
            </p>
            <ul className="site-footer__list site-footer__list--explore">
              {FOOTER.explore.map((item) => (
                <li key={item.id}>
                  <Link
                    to={sectionLink(item.id)}
                    className="site-footer__nav-link">
                    <span className="site-footer__text">{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={BLOG_PATH}
                  className="site-footer__nav-link">
                  <span className="site-footer__text">{FOOTER.blog}</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div
            className="site-footer__column"
            role="group"
            aria-label={FOOTER.connectLabel}
            style={stagger(2)}>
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
                <ExternalLink
                  href={TELEGRAM.href}
                  className="site-footer__link">
                  <SendIcon />
                  <span className="visually-hidden">{`${TELEGRAM.label} `}</span>
                  <span className="site-footer__text">{TELEGRAM.handle}</span>
                </ExternalLink>
              </li>
              {PROFILES.map((profile) => (
                <li key={profile.label}>
                  <ExternalLink
                    href={profile.href}
                    className="site-footer__link">
                    <span className="site-footer__text">{profile.label}</span>
                    <ExternalIcon />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <EditionStrip />
    </footer>
  )
}
