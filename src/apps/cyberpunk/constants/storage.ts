import type { FxMode, ViewMode } from '@cyberpunk/lib/reader/reader-context'

/**
 * A persisted reader setting: its localStorage key, its default, and whether it is read during the
 * first render (`sync`) because a layout or an autoplay decision cannot wait for an effect.
 * `index.html` and `public/404.html` read `sv:redirect` themselves.
 */
export type StoredSetting<T> = { key: string; defaultValue: T; sync: boolean }

const setting = <T>(key: string, defaultValue: T, sync = true): StoredSetting<T> => ({
  key,
  defaultValue,
  sync,
})

export const STORAGE = {
  muted: setting('sv:muted', true, false),
  soundtrackOff: setting('sv:soundtrack-off', false),
  soundtrackHintSeen: setting('sv:soundtrack-hint-seen', false),
  viewMode: setting<ViewMode>('sv:view-mode', 'spread', false),
  fx: setting<FxMode>('sv:fx', 'full', false),
  blackwall: setting('sv:blackwall', false),
  breach: setting<readonly string[]>('sv:breach', []),
} as const

/** The visit log's key; its shape lives with `VisitLog`. */
export const VISITS_KEY = 'sv:visits'

/** Entry slugs remembered individually; older ones only survive in the running count. */
export const ENTRY_MEMORY = 500
