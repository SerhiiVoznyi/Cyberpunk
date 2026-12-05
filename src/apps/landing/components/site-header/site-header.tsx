import './site-header.sass'

import { Link, NavLink } from 'react-router-dom'

import { PROFILE_FACTS } from '@/shared/profile'
import { NAV } from '@landing/content/home'

import { ThemeSwitcher } from '../theme-switcher/theme-switcher'

/** The back-to-top control in the footer returns focus here. */
export const SITE_HOME_LINK_ID = 'site-home-link'

export const SiteHeader = () => (
  <header className="site-header">
    <div className="site-header__row landing-column landing-column--max">
      <Link
        id={SITE_HOME_LINK_ID}
        to="/"
        className="site-header__mark"
        aria-label={`${PROFILE_FACTS.name}, home`}>
        <img
          className="site-header__logo"
          src="/assets/brand/logo.webp"
          alt=""
          width={40}
          height={40}
        />
        <span className="site-header__name">{PROFILE_FACTS.name}</span>
      </Link>
      <nav
        className="site-header__nav"
        aria-label="Main">
        <ul className="site-header__links">
          {NAV.map((item) => (
            <li
              key={item.id}
              className="site-header__item site-header__item--section">
              <Link
                to={{ pathname: '/', hash: `#${item.id}` }}
                className="site-header__link">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="site-header__item">
            <NavLink
              to="/blog"
              className="site-header__link">
              Blog
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="site-header__actions">
        <ThemeSwitcher />
      </div>
    </div>
  </header>
)
