import { artbookMessages } from '@cyberpunk/i18n/messages'

const TEXT = artbookMessages.get().collections

/** An item's state; themes and lists show it through `statusLabel`. */
export type ItemStatus = keyof typeof TEXT.statuses

export type CollectionLink = {
  label: string
  href: string
  /** A Line Awesome class, such as `la-github`. */
  icon?: string
  /** A file served by this site, saved by the browser instead of opened in a new tab. */
  download?: boolean
}

export type CollectionFact = {
  label: string
  value: string
}

export type CollectionSection = {
  title: string
  paragraphs: readonly string[]
}

/** One item of a collection chapter (an application, a game), with its own page at `/<chapter>/<slug>`. */
export type CollectionItem = {
  slug: string
  title: string
  summary: string
  /** ISO date the item shipped or was last updated; the list sorts newest first. */
  date: string
  status: ItemStatus
  tags: readonly string[]
  stack: readonly string[]
  links: readonly CollectionLink[]
  /** Art plate for the detail spread; falls back to the chapter's plate. */
  cover?: string
  /** Display codename in themed lists, such as `VIDEO_DOWNLOADER.dmn`; derived from the slug if unset. */
  codename?: string
  /** Short at-a-glance facts for list cards and the detail spread, such as players or length. */
  facts?: readonly CollectionFact[]
  sections: readonly CollectionSection[]
}

/** The visual world of a collection chapter's spreads; each has its own scoped styles. */
export type ShelfTheme = 'blackwall' | 'arcade'

/** A collection chapter: its items plus the copy and art of its list spread. */
export type Shelf<T extends CollectionItem = CollectionItem> = {
  /** The id of the chapter in `SPREADS`. */
  spreadId: string
  theme: ShelfTheme
  items: readonly T[]
  /** A count with its noun in the right form: `1 cartridge`, `3 cartridges`. */
  count: (count: number) => string
  kicker: string
  plate: string
  /** The list spread's "about" sheet. */
  about: readonly string[]
  /** Shown when the collection has no items yet. */
  empty: string
}

export const statusLabel = (status: ItemStatus) => TEXT.statuses[status]

export const countOf = (shelf: Shelf, count = shelf.items.length) => shelf.count(count)

export const byNewest = <T extends CollectionItem>(items: readonly T[]): readonly T[] =>
  [...items].sort((a, b) => b.date.localeCompare(a.date))

/** The item with this slug, or `undefined`. */
export const findItem = <T extends CollectionItem>(items: readonly T[], slug: string) =>
  items.find((item) => item.slug === slug)
