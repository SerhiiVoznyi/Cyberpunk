import { CHROME } from '@cyberpunk/content/chrome'
import { useReader } from '@cyberpunk/lib/reader'

import { HudButton } from '../hud-button/hud-button'

export const FxToggle = () => {
  const { fx, toggleFx } = useReader()

  return (
    <HudButton
      icon="la-power-off"
      label={CHROME.reduceEffects}
      pressed={fx === 'reduced'}
      onClick={toggleFx}
    />
  )
}
