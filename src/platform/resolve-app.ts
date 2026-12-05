export type AppId = 'landing' | 'cyberpunk'

/** Where the Cyberpunk artbook is mounted; its router strips this prefix from every location. */
export const CYBERPUNK_BASE = '/cyberpunk'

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

export type ResolvedApp = {
  app: AppId
  /** The pathname to replace the current one with before the app renders. */
  rewrite?: string
}

export const resolveApp = (pathname: string): ResolvedApp => {
  const first = pathname.split('/')[1] ?? ''
  const segment = first.toLowerCase()

  if (segment === 'cyberpunk') {
    return first === 'cyberpunk'
      ? { app: 'cyberpunk' }
      : { app: 'cyberpunk', rewrite: CYBERPUNK_BASE + pathname.slice(first.length + 1) }
  }
  if (LEGACY_ARTBOOK_ROOTS.has(segment)) {
    return { app: 'cyberpunk', rewrite: CYBERPUNK_BASE + pathname }
  }
  if (segment === 'home' && pathname.split('/').filter(Boolean).length === 1) {
    return { app: 'landing', rewrite: '/' }
  }
  return { app: 'landing' }
}

/** Resolves the app for the current URL and applies any rewrite without a reload. */
export const enterApp = (): AppId => {
  const { pathname, search, hash } = window.location
  const { app, rewrite } = resolveApp(pathname)
  if (rewrite !== undefined) {
    window.history.replaceState(window.history.state, '', rewrite + search + hash)
  }
  // index.html paints the shell from this marker; legacy links only learn their app here.
  document.documentElement.dataset.app = app
  return app
}
