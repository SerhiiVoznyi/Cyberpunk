import './nav-drawer.sass'

import { useEffect, useId } from 'react'
import { useLocation } from 'react-router-dom'

import { CHROME } from '@cyberpunk/content/chrome'
import { useSoundtrack } from '@cyberpunk/lib/audio'
import { useSpreadNavigation } from '@cyberpunk/lib/reader'

import { FxToggle } from '../fx-toggle/fx-toggle'
import { HudButton } from '../hud-button/hud-button'
import { MainSiteLink } from '../main-site-link/main-site-link'
import { useModalDialog } from '../modal-dialog/use-modal-dialog'
import { Wordmark } from '../wordmark/wordmark'
import { LanguageSwitch } from './language-switch'
import { SiteMapList } from './site-map-list'
import { SoundtrackControls } from './soundtrack-controls'
import { SpreadCounter } from './spread-counter'

/** Phone chrome: the top bar, spread pagination, soundtrack and website map in one left drawer. */
export const NavDrawer = () => {
  // A link to the spread already on screen changes no path, so links close the drawer too.
  const { isOpen, open, close, dialogProps } = useModalDialog({ closeOnLink: true })
  const { ref } = dialogProps
  const titleId = useId()
  const { pathname } = useLocation()
  const { spread } = useSpreadNavigation()
  const { isHinting } = useSoundtrack()

  // Any navigation, from a link, the counter or Back, lands on a new spread with the drawer shut.
  useEffect(() => {
    ref.current?.close()
  }, [pathname, ref])

  return (
    <>
      <div className="nav-drawer-trigger">
        <HudButton
          icon="la-bars"
          label={CHROME.openNavigation}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={open}
          className={isHinting && !isOpen ? 'soundtrack-beacon' : undefined}
        />
      </div>
      <dialog
        {...dialogProps}
        className="nav-drawer"
        aria-labelledby={titleId}>
        <div className="nav-drawer__body">
          <header className="nav-drawer__header">
            <Wordmark
              className="nav-drawer__wordmark"
              size="md"
            />
            <FxToggle />
            <MainSiteLink />
            <HudButton
              icon="la-times"
              label={CHROME.closeNavigation}
              onClick={close}
            />
          </header>
          <h2
            id={titleId}
            className="nav-drawer__kicker">
            {CHROME.navigation} <span aria-hidden="true">//</span>{' '}
            <span className="nav-drawer__chapter">{spread?.chapter ?? CHROME.unmapped}</span>
          </h2>
          <SpreadCounter />
          <SiteMapList />
          <div className="nav-drawer__player">
            <SoundtrackControls />
            <LanguageSwitch />
          </div>
        </div>
      </dialog>
    </>
  )
}
