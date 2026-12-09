import './site-header.sass'

import { lazy, Suspense, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useMediaQuery } from '@mantine/hooks'

import { PROFILE_FACTS } from '@/shared/profile'
import { HEADER, NAV } from '@landing/content/home'

import { ArrowRightIcon, MenuIcon } from '../icons/icons'
import { ThemeSwitcher } from '../theme-switcher/theme-switcher'
import { useActiveSection } from './use-active-section'
import { useHeaderScrolled } from './use-header-scrolled'

// The drawer pulls in Mantine's modal stack; load it only when a visitor opens the menu.
const SiteMenu = lazy(() => import('./site-menu'))

/** The back-to-top control returns focus here. */
export const SITE_HOME_LINK_ID = 'site-home-link'

const MENU_ID = 'site-menu'

export const SiteHeader = () => {
  const scrolled = useHeaderScrolled()
  const activeSection = useActiveSection()
  const narrow = useMediaQuery('(max-width: 767px)', undefined, {
    getInitialValueInEffect: false,
  })
  const [menuOpened, setMenuOpened] = useState(false)
  const [menuRequested, setMenuRequested] = useState(false)
  const [restoreFocus, setRestoreFocus] = useState(true)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // The menu exists only on phones; widening the window closes it.
  if (menuOpened && !narrow) setMenuOpened(false)

  const openMenu = () => {
    setRestoreFocus(true)
    setMenuRequested(true)
    setMenuOpened(true)
  }

  const closeMenu = (navigated: boolean) => {
    setRestoreFocus(!navigated)
    setMenuOpened(false)
  }

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}>
      <div className="site-header__row landing-column landing-column--max">
        <Link
          id={SITE_HOME_LINK_ID}
          to="/"
          className="site-header__mark"
          aria-label={`${PROFILE_FACTS.name}, home`}>
          <span className="site-header__name">{PROFILE_FACTS.name}</span>
          <span className="site-header__motto">{HEADER.motto}</span>
        </Link>
        <nav
          className="site-header__nav"
          aria-label={HEADER.navLabel}>
          <ul className="site-header__links">
            {NAV.map((item) => (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  className="site-header__link"
                  aria-current={activeSection === item.id ? 'true' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <ThemeSwitcher />
          <NavLink
            to="/blog"
            className="site-header__cta">
            {HEADER.blog}
            <ArrowRightIcon className="site-header__cta-icon" />
          </NavLink>
          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-button"
            aria-label={HEADER.menuOpen}
            aria-haspopup="dialog"
            aria-expanded={menuOpened}
            aria-controls={menuOpened ? MENU_ID : undefined}
            onClick={openMenu}>
            <MenuIcon />
          </button>
        </div>
      </div>
      {menuRequested ? (
        <Suspense fallback={null}>
          <SiteMenu
            id={MENU_ID}
            opened={menuOpened}
            activeSection={activeSection}
            onClose={closeMenu}
            onClosed={() => {
              if (restoreFocus) menuButtonRef.current?.focus()
            }}
          />
        </Suspense>
      ) : null}
    </header>
  )
}
