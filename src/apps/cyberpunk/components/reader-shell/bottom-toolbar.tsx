import { useLocation } from 'react-router-dom'

import { CHROME } from '@cyberpunk/content/chrome'
import { NETWATCH } from '@cyberpunk/content/netwatch'
import { useSpreadNavigation } from '@cyberpunk/lib/reader'

import { MainSiteLink } from '../main-site-link/main-site-link'
import { LanguageSwitch } from './language-switch'
import { SoundtrackControls } from './soundtrack-controls'
import { SpreadCounter } from './spread-counter'
import { ViewModeToggle } from './view-mode-toggle'
import { ZoomControls } from './zoom-controls'

export const BottomToolbar = () => {
  const { spread } = useSpreadNavigation()
  const { pathname } = useLocation()
  const fallback = pathname === NETWATCH.path ? NETWATCH.label : CHROME.signalLost

  return (
    <footer className="bottom-toolbar">
      <p className="bottom-toolbar__title">
        <span aria-hidden="true">// </span>
        {spread?.label ?? fallback}
      </p>
      <div className="bottom-toolbar__controls">
        <SpreadCounter />
        <ViewModeToggle />
        <SoundtrackControls />
        <ZoomControls />
        <LanguageSwitch />
        <MainSiteLink />
      </div>
    </footer>
  )
}
