import { CHROME } from '@cyberpunk/content/chrome'
import { PROFILE } from '@cyberpunk/content/profile'
import { useSpreadNavigation } from '@cyberpunk/lib/reader'

import { FxToggle } from '../fx-toggle/fx-toggle'
import { Wordmark } from '../wordmark/wordmark'

export const TopBar = () => {
  const { spread } = useSpreadNavigation()

  return (
    <header className="top-bar">
      <Wordmark
        className="top-bar__wordmark"
        size="xl"
      />
      <div className="top-bar__chip">
        <span className="top-bar__handle">{PROFILE.handle}</span>
        <FxToggle />
      </div>
      <p className="top-bar__status">
        <span
          className="top-bar__pulse"
          aria-hidden="true"
        />
        <span className="top-bar__status-label">{CHROME.chapter}</span>
        <span className="top-bar__status-value">{spread?.chapter ?? CHROME.unmapped}</span>
      </p>
    </header>
  )
}
