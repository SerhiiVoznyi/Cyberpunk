import { CHROME } from '@cyberpunk/content/chrome'
import { useReader } from '@cyberpunk/lib/reader'

import { HudButton } from '../hud-button/hud-button'

export const ViewModeToggle = () => {
  const { viewMode, canToggleView, toggleViewMode } = useReader()

  return (
    <HudButton
      icon="la-columns"
      label={CHROME.twoPage}
      pressed={viewMode === 'spread'}
      disabled={!canToggleView}
      onClick={toggleViewMode}
      className="view-mode-toggle"
    />
  )
}
