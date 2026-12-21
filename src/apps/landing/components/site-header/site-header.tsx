import './site-header.sass'

import { lazy, Suspense, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

import { BLOG_PATH } from '@/shared/constants/routes'
import { SITE_HOME_LINK_ID, SITE_MENU_ID } from '@landing/constants/dom'
import { HEADER_MENU_QUERY } from '@landing/constants/media'
import { HEADER } from '@landing/content/home'
import { useLazyDisclosure } from '@landing/lib/disclosure/use-lazy-disclosure'
import { useMedia } from '@landing/lib/media/use-media'

import { ArrowRightIcon, MenuIcon } from '../icons/icons'
import { NavLinks } from '../nav-links/nav-links'
import { ThemeSwitcher } from '../theme-switcher/theme-switcher'
import { Wordmark } from '../wordmark/wordmark'
import { useActiveSection } from './use-active-section'
import { useHeaderScrolled } from './use-header-scrolled'

// The drawer pulls in Mantine's modal stack; load it only when a visitor opens the menu.
const SiteMenu = lazy(() =>
  import('./site-menu').then((module) => ({ default: module.SiteMenu })),
)

export const SiteHeader = () => {
  const scrolled = useHeaderScrolled()
  const activeSection = useActiveSection()
  const narrow = useMedia(HEADER_MENU_QUERY)
  const menu = useLazyDisclosure()
  const [restoreFocus, setRestoreFocus] = useState(true)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // The menu exists only on phones; widening the window closes it.
  if (menu.opened && !narrow) menu.close()

  const openMenu = () => {
    setRestoreFocus(true)
    menu.open()
  }

  const closeMenu = (navigated: boolean) => {
    setRestoreFocus(!navigated)
    menu.close()
  }

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}>
      <div className="site-header__row landing-column landing-column--max">
        <Wordmark
          block="site-header"
          id={SITE_HOME_LINK_ID}
        />
        <nav
          className="site-header__nav"
          aria-label={HEADER.navLabel}>
          <ul className="site-header__links">
            <NavLinks
              linkClassName="site-header__link"
              activeSection={activeSection}
            />
          </ul>
        </nav>
        <div className="site-header__actions">
          <ThemeSwitcher />
          <NavLink
            to={BLOG_PATH}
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
            aria-expanded={menu.opened}
            aria-controls={menu.opened ? SITE_MENU_ID : undefined}
            onClick={openMenu}>
            <MenuIcon />
          </button>
        </div>
      </div>
      {menu.requested ? (
        <Suspense fallback={null}>
          <SiteMenu
            id={SITE_MENU_ID}
            opened={menu.opened}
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
