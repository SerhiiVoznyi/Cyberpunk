import { artbookMessages } from '@cyberpunk/i18n/messages'

import { normalizePath } from './paths'

/**
 * Routes that open only after the reader cracks the breach. A rule is one of:
 * - an exact path: '/contact';
 * - '/prefix/*', everything under it but not the path itself ('/blog/*' guards every entry,
 *   not the Journal);
 * - '/prefix/**', the path and everything under it ('/experience/**' guards Experience,
 *   Applications, Games and every item under them).
 * One solve opens a whole rule. This is a game gate, not access control: the content of every
 * route still ships to the client.
 */
const PROTECTED_ROUTES: readonly string[] = ['/contact', '/experience/**']

/** The riddle's phrasing: status lines, readout labels, sheets and the pick rules. */
export const BREACH_COPY = artbookMessages.get().breach

const matches = (rule: string, pathname: string) => {
  if (rule.endsWith('/**')) {
    const base = rule.slice(0, -3)
    return pathname === base || pathname.startsWith(`${base}/`)
  }
  if (rule.endsWith('/*')) {
    const base = rule.slice(0, -2)
    return pathname.startsWith(`${base}/`)
  }
  return pathname === normalizePath(rule)
}

/** The rule guarding a path, or null. The Map ('/') is never protected: start-over lives there. */
export const protectedRuleFor = (pathname: string): string | null => {
  const path = normalizePath(pathname)
  if (path === '/') return null
  return PROTECTED_ROUTES.find((rule) => matches(rule, path)) ?? null
}
