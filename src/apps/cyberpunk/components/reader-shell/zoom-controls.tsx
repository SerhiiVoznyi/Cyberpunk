import { ZOOM } from '@cyberpunk/constants/reader'
import { CHROME } from '@cyberpunk/content/chrome'
import { useReader } from '@cyberpunk/lib/reader'

import { HudButton } from '../hud-button/hud-button'

export const ZoomControls = () => {
  const { zoom, zoomIn, zoomOut } = useReader()

  return (
    <div
      className="zoom-controls"
      role="group"
      aria-label={CHROME.zoom}>
      <HudButton
        icon="la-search-minus"
        label={CHROME.zoomOut}
        variant="ghost"
        disabled={zoom <= ZOOM.min}
        onClick={zoomOut}
      />
      <HudButton
        icon="la-search-plus"
        label={CHROME.zoomIn}
        variant="ghost"
        disabled={zoom >= ZOOM.max}
        onClick={zoomIn}
      />
    </div>
  )
}
