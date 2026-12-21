import { BOARD, boardRow } from '@cyberpunk/constants/map'
import { ENTRY_ID_PREFIX, MAP_PATH, READ_MODE_SUFFIX } from '@cyberpunk/constants/routes'
import { getJournalManifest, pad2, peekPost } from '@cyberpunk/services'

import { APPLICATIONS } from './applications'
import type { CollectionItem } from './collections'
import { GAMES } from './games'
import { normalizePath } from './paths'
import type { PerkIcon } from './perks'
import { STICKERS } from './stickers'

/** How a chapter shows on the Map: its perk, the place in its tooltip and its briefing sticker. */
export type ChapterPerk = {
  icon: PerkIcon
  place: string
  sticker?: string
}

/**
 * Where a chapter's perk sits on the board (`BOARD.height` units tall): a row of the chapter column, or a
 * free cell (`[x, y]`) beside its parent. A cell's wire may run along an outer `lane` (a board
 * `y` above or below every tile) so it never crosses another bundle.
 */
export type BoardSpot =
  { row: number } | { cell: readonly [number, number]; lane?: number }

/** Pages filed under a chapter at `<path>/:slug`, read between it and the next chapter. */
export type SpreadChildren = {
  /** Visits are logged as `<idPrefix>:<slug>`. */
  idPrefix: string
  /** Where a child sorts between its chapter (0) and the next chapter (1). */
  order: (slug: string) => number
  /** Child slugs in reading order, when they are known up front. */
  slugs?: () => readonly string[]
}

export type SpreadMeta = {
  id: string
  path: string
  label: string
  chapter: string
  teaser: string
  /** Set on chapters: a perk on the Map and a briefing sheet beside it. */
  perk?: ChapterPerk
  /** The chapter it opens from on the Map; the Map itself when unset. */
  parent?: string
  board?: BoardSpot
  children?: SpreadChildren
}

const collectionChildren = (
  idPrefix: string,
  items: readonly CollectionItem[],
): SpreadChildren => ({
  idPrefix,
  order: (slug) => {
    const index = items.findIndex((item) => item.slug === slug)
    return index < 0 ? 0.5 : (index + 1) / (items.length + 1)
  },
  slugs: () => items.map((item) => item.slug),
})

/** The chapters, in reading order. Child pages are read between their chapter and the next. */
export const SPREADS: readonly SpreadMeta[] = [
  {
    id: 'map',
    path: MAP_PATH,
    label: 'Map',
    chapter: 'Map',
    teaser: 'Every chapter of the file, one jump away.',
  },
  {
    id: 'profile',
    path: '/profile',
    label: 'Profile',
    chapter: 'Profile',
    teaser: 'Who is behind the visor.',
    perk: { icon: 'profile', place: 'Identity core', sticker: STICKERS.terminal },
    board: { row: boardRow(0) },
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    chapter: 'Contact',
    teaser: 'Open a channel.',
    perk: { icon: 'contact', place: 'Open channel', sticker: STICKERS.antenna },
    parent: 'profile',
    board: { cell: [BOARD.entryX, boardRow(0)] },
  },
  {
    id: 'experience',
    path: '/experience',
    label: 'Experience',
    chapter: 'Experience',
    teaser: 'What I build, and the stack I build it with.',
    perk: { icon: 'experience', place: 'Combat record', sticker: STICKERS.server },
    board: { row: BOARD.root[1] },
  },
  {
    id: 'applications',
    path: '/experience/applications',
    label: 'Applications',
    chapter: 'Applications',
    teaser: 'Software I designed, built and shipped.',
    perk: { icon: 'applications', place: 'Software foundry', sticker: STICKERS.cloud },
    parent: 'experience',
    board: { cell: [BOARD.entryX, boardRow(1)] },
    children: collectionChildren('applications', APPLICATIONS),
  },
  {
    id: 'games',
    path: '/experience/games',
    label: 'Games',
    chapter: 'Games',
    teaser: 'Small games you can play right here.',
    perk: { icon: 'games', place: 'Braindance arcade', sticker: STICKERS.chip },
    parent: 'experience',
    board: { cell: [BOARD.entryX, boardRow(2)] },
    children: collectionChildren('games', GAMES),
  },
  {
    id: 'journal',
    path: '/blog',
    label: 'Archive',
    chapter: 'Archive',
    teaser: 'Field notes on architecture, cloud and leadership.',
    perk: { icon: 'archive', place: 'Memory shards', sticker: STICKERS.nodes },
    board: { row: boardRow(3) },
    children: {
      idPrefix: ENTRY_ID_PREFIX,
      // Entries sort newest first, so turning from one entry to an older one turns forward.
      order: (slug) => {
        const position = peekPost(slug)?.position
        return position ? position / (getJournalManifest().total + 1) : 0.5
      },
    },
  },
]

/** The chapters with a perk and a briefing on the Map, in reading order. */
export const CHAPTERS = SPREADS.filter((spread) => spread.perk)

export const spreadById = (id: string) => SPREADS.find((spread) => spread.id === id)

export const JOURNAL_INDEX = SPREADS.findIndex((spread) => spread.id === 'journal')

export type SpreadChild = {
  spreadIndex: number
  spread: SpreadMeta & { children: SpreadChildren }
  slug: string
}

const hasChildren = (spread: SpreadMeta): spread is SpreadChild['spread'] =>
  Boolean(spread.children)

// The one path segment after a chapter's own path, or `null`.
const slugUnder = (spread: SpreadMeta, path: string) => {
  const rest = path.startsWith(`${spread.path}/`)
    ? path.slice(spread.path.length + 1)
    : ''
  return rest && !rest.includes('/') ? rest : null
}

/** The chapter and slug of a child page (`/blog/:slug`, `/experience/games/:slug`, …), or `null`. */
export const childOf = (pathname: string): SpreadChild | null => {
  const path = normalizePath(pathname)
  for (const [spreadIndex, spread] of SPREADS.entries()) {
    if (!hasChildren(spread)) continue
    const slug = slugUnder(spread, path)
    if (slug !== null) return { spreadIndex, spread, slug: decodeURIComponent(slug) }
  }
  return null
}

export const childPath = (spread: SpreadMeta, slug: string) =>
  `${spread.path}/${encodeURIComponent(slug)}`

/** The visit-log id of a child page. */
export const childVisitId = (spread: SpreadMeta, slug: string) =>
  `${spread.children?.idPrefix ?? spread.id}:${slug}`

/** The slug of a journal entry route, or `null` for any other path. */
export const entrySlugOf = (pathname: string) => {
  const child = childOf(pathname)
  return child?.spreadIndex === JOURNAL_INDEX ? child.slug : null
}

export const entryPath = (slug: string) => childPath(SPREADS[JOURNAL_INDEX], slug)

/** A plain reading view of an entry, outside the artbook and its reading order. */
export const READ_MODE_ROUTE = `${SPREADS[JOURNAL_INDEX].path}/:slug${READ_MODE_SUFFIX}`

export const readModePath = (slug: string) => `${entryPath(slug)}${READ_MODE_SUFFIX}`

/** Child pages belong to their chapter; the counter shows the chapter's number. */
export const findSpreadIndex = (pathname: string) =>
  childOf(pathname)?.spreadIndex ??
  SPREADS.findIndex((spread) => spread.path === normalizePath(pathname))

/**
 * A sortable reading position: child pages sit between their chapter and the next one, so
 * turning from one to the next turns the page forward.
 */
export const spreadOrder = (pathname: string) => {
  const child = childOf(pathname)
  if (child) return child.spreadIndex + child.spread.children.order(child.slug)
  return findSpreadIndex(pathname)
}

export const formatSpreadNumber = (index: number) => (index < 0 ? '--' : pad2(index + 1))

/** "03 of 07": a chapter's place among all chapters. */
export const formatSpreadPosition = (index: number) =>
  `${formatSpreadNumber(index)} of ${pad2(SPREADS.length)}`

/** The chapter a path belongs to; child pages count as their chapter. */
export const spreadAt = (pathname: string): SpreadMeta | undefined =>
  SPREADS[findSpreadIndex(pathname)]

/** The visit and map id of a journal entry. */
export const entryVisitId = (slug: string) => `${ENTRY_ID_PREFIX}:${slug}`

/** The slug in an entry id from `entryVisitId`, or null for any other id. */
export const slugOfEntryId = (id: string) =>
  id.startsWith(`${ENTRY_ID_PREFIX}:`) ? id.slice(ENTRY_ID_PREFIX.length + 1) : null
