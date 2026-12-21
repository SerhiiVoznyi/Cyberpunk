import './site-menu.sass'

import { NavLink } from 'react-router-dom'
import { Drawer } from '@mantine/core'

import { BLOG_PATH } from '@/shared/constants/routes'
import { DRAWER_TRANSITION_MS } from '@landing/constants/motion'
import { MENU_DRAWER } from '@landing/constants/ui'
import { HEADER } from '@landing/content/home'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { ArrowRightIcon } from '../icons/icons'
import { NavLinks } from '../nav-links/nav-links'

type SiteMenuProps = {
  id: string
  opened: boolean
  activeSection: string | null
  /** `navigated` is true when a link closed the menu, so the page can move focus itself. */
  onClose: (navigated: boolean) => void
  onClosed: () => void
}

/**
 * The phone menu: the header's section anchors and the blog, in a drawer from the right. Mantine
 * portals it into the body, clear of the header's `backdrop-filter`. Loaded on first open, so it
 * mounts already open; `onClosed` returns focus instead of Mantine.
 */
export const SiteMenu = ({
  id,
  opened,
  activeSection,
  onClose,
  onClosed,
}: SiteMenuProps) => {
  const { reduceMotion } = useLandingTheme()

  return (
    <Drawer
      id={id}
      opened={opened}
      onClose={() => onClose(false)}
      onExitTransitionEnd={onClosed}
      returnFocus={false}
      position="right"
      size={MENU_DRAWER.size}
      title={HEADER.menuTitle}
      transitionProps={{ duration: reduceMotion ? 0 : DRAWER_TRANSITION_MS }}
      overlayProps={MENU_DRAWER.overlay}
      closeButtonProps={{ 'aria-label': HEADER.menuClose }}
      classNames={{
        content: 'site-menu',
        header: 'site-menu__header',
        title: 'site-menu__title',
        body: 'site-menu__body',
        close: 'site-menu__close',
      }}>
      <nav aria-label={HEADER.menuNavLabel}>
        <ul className="site-menu__list">
          <NavLinks
            linkClassName="site-menu__link"
            activeSection={activeSection}
            onNavigate={() => onClose(true)}
          />
          <li>
            <NavLink
              to={BLOG_PATH}
              className="site-menu__link"
              onClick={() => onClose(true)}>
              {HEADER.blog}
              <ArrowRightIcon className="site-menu__arrow" />
            </NavLink>
          </li>
        </ul>
      </nav>
    </Drawer>
  )
}
