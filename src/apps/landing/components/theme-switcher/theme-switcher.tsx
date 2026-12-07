import './theme-switcher.sass'

import { lazy, Suspense, useRef, useState } from 'react'

import { APPEARANCE } from '@landing/content/appearance'
import { readHintSeen, writeHintSeen } from '@landing/lib/theme/theme-storage'
import { swatchesFor } from '@landing/lib/theme/themes'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { ChevronDownIcon } from '../icons/icons'
import { ThemeHint } from './theme-hint'
import { ThemeSwatches } from './theme-swatches'

// The dialog pulls in Mantine's modal stack; load it only when a visitor asks for it.
const AppearanceDialog = lazy(() => import('./appearance-dialog'))

/** Header pill that shows the active theme and opens the Appearance dialog. */
export const ThemeSwitcher = () => {
  const { theme, custom } = useLandingTheme()
  const [opened, setOpened] = useState(false)
  const [requested, setRequested] = useState(false)
  const [hintDone, setHintDone] = useState(readHintSeen)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const name = APPEARANCE.themes[theme].short

  const finishHint = () => {
    writeHintSeen()
    setHintDone(true)
  }

  const open = () => {
    finishHint()
    setRequested(true)
    setOpened(true)
  }

  return (
    <div className="theme-switcher">
      <button
        ref={buttonRef}
        type="button"
        className="theme-switcher__button"
        aria-label={APPEARANCE.buttonLabel(name)}
        aria-haspopup="dialog"
        aria-expanded={opened}
        onClick={open}>
        <ThemeSwatches
          colors={swatchesFor(theme, custom)}
          className="theme-switcher__dots"
        />
        <span className="theme-switcher__name">{name}</span>
        <ChevronDownIcon className="theme-switcher__chevron" />
      </button>
      {hintDone ? null : (
        <ThemeHint
          onTry={open}
          onDismiss={finishHint}
        />
      )}
      {requested ? (
        <Suspense fallback={null}>
          <AppearanceDialog
            opened={opened}
            onClose={() => setOpened(false)}
            onClosed={() => buttonRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </div>
  )
}
