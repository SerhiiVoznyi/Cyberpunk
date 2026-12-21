import {
  childOf,
  childPath,
  entryPath,
  entrySlugOf,
  findSpreadIndex,
  JOURNAL_INDEX,
  type SpreadMeta,
  SPREADS,
} from '@cyberpunk/content/spreads'

/** An entry's neighbours in reading order, newest first. */
export type EntryNeighbours = { newer: string | null; older: string | null }

/** The Journal's ends: the entries read right after and right before it. */
export type JournalEnds = { newest: string | null; oldest: string | null }

/** Child slugs a chapter knows up front; the Journal reads its entries from the manifest. */
const itemsOf = (spread: SpreadMeta | undefined) => spread?.children?.slugs?.() ?? []

const spreadPath = (index: number) => SPREADS[index]?.path ?? null

/**
 * The artbook's reading order: a chapter, then its child pages in order (Journal entries newest to
 * oldest), then the next chapter. Answers with paths; an entry's neighbours come from the entry
 * itself, since there may be too many to list.
 */
export class ReadingOrder {
  constructor(private readonly journal: JournalEnds) {}

  previous(pathname: string, entry: EntryNeighbours | null): string | null {
    const slug = entrySlugOf(pathname)
    if (slug !== null) return entry?.newer ? entryPath(entry.newer) : spreadPath(JOURNAL_INDEX)
    const child = childOf(pathname)
    if (child) {
      const siblings = itemsOf(child.spread)
      const at = siblings.indexOf(child.slug)
      return at > 0 ? childPath(child.spread, siblings[at - 1]) : child.spread.path
    }
    const index = findSpreadIndex(pathname)
    if (index === JOURNAL_INDEX + 1 && this.journal.oldest) return entryPath(this.journal.oldest)
    if (index <= 0) return null
    const previous = SPREADS[index - 1]
    const last = itemsOf(previous).at(-1)
    return last ? childPath(previous, last) : previous.path
  }

  next(pathname: string, entry: EntryNeighbours | null): string | null {
    const slug = entrySlugOf(pathname)
    if (slug !== null) {
      return entry?.older ? entryPath(entry.older) : spreadPath(JOURNAL_INDEX + 1)
    }
    const child = childOf(pathname)
    if (child) {
      const siblings = itemsOf(child.spread)
      const at = siblings.indexOf(child.slug)
      return at >= 0 && at < siblings.length - 1
        ? childPath(child.spread, siblings[at + 1])
        : spreadPath(child.spreadIndex + 1)
    }
    const index = findSpreadIndex(pathname)
    if (index === JOURNAL_INDEX && this.journal.newest) return entryPath(this.journal.newest)
    const first = index >= 0 ? itemsOf(SPREADS[index])[0] : undefined
    return first ? childPath(SPREADS[index], first) : spreadPath(index < 0 ? 0 : index + 1)
  }

  hasPrevious(pathname: string) {
    return findSpreadIndex(pathname) > 0
  }

  hasNext(pathname: string, entry: EntryNeighbours | null) {
    const last = SPREADS.length - 1
    if (entrySlugOf(pathname) !== null) return Boolean(entry?.older) || JOURNAL_INDEX < last
    return childOf(pathname) !== null || findSpreadIndex(pathname) < last
  }
}
