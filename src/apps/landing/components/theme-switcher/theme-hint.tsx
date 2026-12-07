import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useMediaQuery } from '@mantine/hooks'

import { APPEARANCE } from '@landing/content/appearance'

import { CloseIcon } from '../icons/icons'

/** How long a first-time visitor reads the page before the callout appears. */
const HINT_DELAY_MS = 4000

type ThemeHintProps = {
  /** Opens the Appearance dialog; the opener also retires the callout. */
  onTry: () => void
  /** Retires the callout for good. */
  onDismiss: () => void
}

/**
 * One-time callout under the theme button that invites a visitor to try the themes. A polite status
 * region: it never takes focus, and the live region exists before its text arrives so it is announced.
 */
export const ThemeHint = ({ onTry, onDismiss }: ThemeHintProps) => {
  const [shown, setShown] = useState(false)
  // Phones dock it at the bottom of the screen. The header's backdrop-filter would make `fixed`
  // relative to the header, so there it renders into the body instead.
  const docked = useMediaQuery('(max-width: 639px)', undefined, {
    getInitialValueInEffect: false,
  })

  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), HINT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!shown) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [shown, onDismiss])

  const hint = (
    <div
      className="theme-hint"
      role="status"
      data-shown={shown}>
      {shown ? (
        <>
          <p className="theme-hint__text">
            <strong>{APPEARANCE.hint.title}</strong> {APPEARANCE.hint.body}
          </p>
          <button
            type="button"
            className="landing-button landing-button--primary theme-hint__try"
            onClick={onTry}>
            {APPEARANCE.hint.action}
          </button>
          <button
            type="button"
            className="theme-hint__close"
            aria-label={APPEARANCE.hint.dismiss}
            onClick={onDismiss}>
            <CloseIcon />
          </button>
        </>
      ) : null}
    </div>
  )

  return docked ? createPortal(hint, document.body) : hint
}
