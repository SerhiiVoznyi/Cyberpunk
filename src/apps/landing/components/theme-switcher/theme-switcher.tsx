import './theme-switcher.sass'

import { lazy, Suspense, useRef, useState } from 'react'
import { ActionIcon } from '@mantine/core'

import { APPEARANCE } from '@landing/content/appearance'

import { PaletteIcon } from '../icons/icons'

// The dialog pulls in Mantine's modal stack; load it only when a visitor asks for it.
const AppearanceDialog = lazy(() => import('./appearance-dialog'))

/** Header button that opens the Appearance dialog. */
export const ThemeSwitcher = () => {
  const [opened, setOpened] = useState(false)
  const [requested, setRequested] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const open = () => {
    setRequested(true)
    setOpened(true)
  }

  return (
    <>
      <ActionIcon
        ref={buttonRef}
        variant="transparent"
        size={44}
        className="theme-switcher"
        aria-label={APPEARANCE.button}
        aria-haspopup="dialog"
        aria-expanded={opened}
        onClick={open}>
        <PaletteIcon />
      </ActionIcon>
      {requested ? (
        <Suspense fallback={null}>
          <AppearanceDialog
            opened={opened}
            onClose={() => setOpened(false)}
            onClosed={() => buttonRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </>
  )
}
