/** Reader hotkeys, in Mantine `useHotkeys` notation. */
export const HOTKEYS = {
  previous: 'ArrowLeft',
  next: 'ArrowRight',
  mute: 'm',
  zoomIn: ['[plus]', 'shift+[plus]', '='],
  zoomOut: '-',
  /** Zooms out first, then goes back to the map. */
  back: 'Escape',
} as const

/** Keys that skip the page-turn breach. Escape is also the back hotkey, so a skip must not leak to it. */
export const SKIP_BREACH_KEYS: ReadonlySet<string> = new Set(['Escape', 'Enter', ' '])

/** Closes a modal panel. */
export const CLOSE_KEY = 'Escape'
