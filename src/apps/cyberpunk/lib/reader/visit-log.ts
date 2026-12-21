import { ENTRY_MEMORY } from '@cyberpunk/constants/storage'
import {
  childOf,
  childVisitId,
  entrySlugOf,
  entryVisitId,
  spreadAt,
} from '@cyberpunk/content/spreads'

/** What this reader has opened, as stored: plain data, so it survives JSON. */
export type VisitLog = {
  /** Chapter ids, and `<chapter>:<slug>` ids for collection items. */
  spreads: readonly string[]
  /** The most recent entry slugs, newest first. */
  entries: readonly string[]
  /** Distinct entries ever read, including those that fell out of `entries`. */
  entryCount: number
}

export const EMPTY_VISITS: VisitLog = { spreads: [], entries: [], entryCount: 0 }

/** The log with the page at `pathname` added; the same log when it was already there. */
export const withVisit = (log: VisitLog, pathname: string): VisitLog => {
  const slug = entrySlugOf(pathname)
  if (slug !== null) {
    return log.entries.includes(slug)
      ? log
      : {
          ...log,
          entries: [slug, ...log.entries].slice(0, ENTRY_MEMORY),
          entryCount: log.entryCount + 1,
        }
  }
  const child = childOf(pathname)
  const id = child ? childVisitId(child.spread, child.slug) : spreadAt(pathname)?.id
  if (!id || log.spreads.includes(id)) return log
  return { ...log, spreads: [...log.spreads, id] }
}

/** Every visited id, in the form the map and the drawer key their stops by. */
export const visitedIds = (log: VisitLog) =>
  new Set([...log.spreads, ...log.entries.map(entryVisitId)])
