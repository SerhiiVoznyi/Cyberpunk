import './site-menu.sass'

import { Link, NavLink } from 'react-router-dom'
import { Drawer } from '@mantine/core'

import { HEADER, NAV } from '@landing/content/home'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { ArrowRightIcon } from '../icons/icons'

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
const SiteMenu = ({ id, opened, activeSection, onClose, onClosed }: SiteMenuProps) => {
  const { reduceMotion } = useLandingTheme()

  return (
    <Drawer
      id={id}
      opened={opened}
      onClose={() => onClose(false)}
      onExitTransitionEnd={onClosed}
      returnFocus={false}
      position="right"
      size="min(20rem, 85vw)"
      title={HEADER.menuTitle}
      transitionProps={{ duration: reduceMotion ? 0 : 220 }}
      overlayProps={{ backgroundOpacity: 0.4, blur: 2 }}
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
          {NAV.map((item) => (
            <li key={item.id}>
              <Link
                to={{ pathname: '/', hash: `#${item.id}` }}
                className="site-menu__link"
                aria-current={activeSection === item.id ? 'true' : undefined}
                onClick={() => onClose(true)}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <NavLink
              to="/blog"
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

export default SiteMenu
