import { CYBERPUNK_BASE } from '@/shared/constants/routes'
import { setLocale } from '@/shared/i18n/active-locale'
import {
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
  LOCALE_STORAGE_KEY,
  localizedPath,
  splitLocale,
} from '@/shared/i18n/locale'
import { session } from '@/shared/storage/safe-storage'

export type AppId = 'landing' | 'cyberpunk'

const CYBERPUNK_SEGMENT = CYBERPUNK_BASE.slice(1)

/**
 * Root paths the artbook owned before it moved under `/cyberpunk`, kept so shared links still land.
 * Fixed on purpose: new chapters only ever live under `/cyberpunk`. `blog` is not here: `/blog`
 * belongs to the landing blog, which serves the same posts.
 */
const LEGACY_ARTBOOK_ROOTS: ReadonlySet<string> = new Set([
  'profile',
  'experience',
  'contact',
  'netwatch',
  'identity',
  'dossier',
  'uplink',
  'applications',
  'games',
])

/** The app for a path without its language prefix, and the path it should have. */
const appFor = (path: string): { app: AppId; path: string } => {
  const first = path.split('/')[1] ?? ''
  const segment = first.toLowerCase()

  if (segment === CYBERPUNK_SEGMENT) {
    return { app: 'cyberpunk', path: CYBERPUNK_BASE + path.slice(first.length + 1) }
  }
  if (LEGACY_ARTBOOK_ROOTS.has(segment)) {
    return { app: 'cyberpunk', path: CYBERPUNK_BASE + path }
  }
  if (segment === 'home' && path.split('/').filter(Boolean).length === 1) {
    return { app: 'landing', path: '/' }
  }
  return { app: 'landing', path }
}

export type ResolvedApp = {
  app: AppId
  locale: Locale
  /** The pathname to replace the current one with before the app renders. */
  rewrite?: string
}

/**
 * The app and language for a URL. A language prefix wins; without one the language stored for this
 * tab applies; otherwise the default. `index.html` repeats the language rules before first paint.
 */
export const resolveApp = (pathname: string, stored: Locale | null = null): ResolvedApp => {
  const { locale: named, path } = splitLocale(pathname)
  const locale = named ?? stored ?? DEFAULT_LOCALE
  const target = appFor(path)
  const canonical = localizedPath(locale, target.path)
  return {
    app: target.app,
    locale,
    ...(canonical === pathname ? {} : { rewrite: canonical }),
  }
}

/** Resolves the app and language for the current URL and applies any rewrite without a reload. */
export const enterApp = (): ResolvedApp => {
  const { pathname, search, hash } = window.location
  const stored = session.get(LOCALE_STORAGE_KEY)
  const resolved = resolveApp(pathname, isLocale(stored) ? stored : null)
  const { app, locale, rewrite } = resolved
  if (rewrite !== undefined) {
    window.history.replaceState(window.history.state, '', rewrite + search + hash)
  }
  // Only a language the URL named is a choice worth keeping; plain English visits store nothing.
  if (splitLocale(pathname).locale) session.set(LOCALE_STORAGE_KEY, locale)
  setLocale(locale)
  // index.html paints the shell from these; legacy links only learn their app here.
  document.documentElement.dataset.app = app
  document.documentElement.lang = locale
  return resolved
}
