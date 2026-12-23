import { CHROME } from '@cyberpunk/content/chrome'
import { formatSpreadNumber } from '@cyberpunk/content/spreads'
import { useSpreadNavigation } from '@cyberpunk/lib/reader'
import { formatCount, pad2 } from '@cyberpunk/services'

import { HudButton } from '../hud-button/hud-button'

export const SpreadCounter = () => {
  const { index, total, entry, hasPrevious, hasNext, goPrevious, goNext } =
    useSpreadNavigation()

  return (
    <nav
      className="spread-counter"
      aria-label={CHROME.pagination}>
      <HudButton
        icon="la-arrow-left"
        label={CHROME.previousSpread}
        disabled={!hasPrevious}
        onClick={goPrevious}
      />
      <p className="spread-counter__readout">
        <span className="spread-counter__label">{CHROME.spread}:</span>{' '}
        <strong>{formatSpreadNumber(index)}</strong> <span>{CHROME.of}</span>{' '}
        <strong>{pad2(total)}</strong>
        {entry && (
          <span className="spread-counter__entry">
            {' // '}
            <span className="spread-counter__label">{CHROME.entry}</span>{' '}
            <strong>{formatCount(entry.position)}</strong> <span>{CHROME.of}</span>{' '}
            <strong>{formatCount(entry.total)}</strong>
          </span>
        )}
      </p>
      <HudButton
        icon="la-arrow-right"
        label={CHROME.nextSpread}
        disabled={!hasNext}
        onClick={goNext}
      />
    </nav>
  )
}
