import { createHash } from 'node:crypto'

import {
  indexFile,
  monthFile,
  postFile,
  searchFile,
  TAG_INDEX_FILE,
  tagFile,
} from '../../src/shared/posts/journal-layout'
import { estimateReadingMinutes, renderMarkdown } from '../../src/shared/posts/markdown'
import type {
  JournalManifest,
  MonthEntry,
  PostDetail,
  PostSummary,
  TagEntry,
} from '../../src/shared/posts/posts.types'
import {
  shardOf,
  tagToken,
  TOKEN_POSITION_CAP,
  tokenize,
} from '../../src/shared/posts/search-tokens'
import type { Source } from './sources'

// Two pages of twelve cards per file: a page of the index is one request, and a page of search
// results touches at most twelve small files.
const FILE_PAGE_SIZE = 24
/** Newest entries inlined in the manifest. */
const LATEST = 12
/** Most used tags inlined in the manifest; the rest live in the tag index. */
const TOP_TAGS = 200
const RELATED = 3
/** Neighbours by date checked on each side, per shared tag, when scoring related entries. */
const RELATED_WINDOW = 8
const VERSION_LENGTH = 10

export type Compiled = { manifest: JournalManifest; files: Map<string, string> }

const tagKey = (tag: string) =>
  tag.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'tag'

const chunk = <T>(list: readonly T[], size: number) =>
  Array.from({ length: Math.ceil(list.length / size) }, (_, index) =>
    list.slice(index * size, index * size + size),
  )

/** Compiles ordered sources (see `orderSources`) into the manifest and the paged JSON files. */
export const compile = (
  entries: readonly Source[],
  /** A tag's name in the entries' language, so a search finds it by that name too. */
  tagLabel: (tag: string) => string = (tag) => tag,
): Compiled => {
  const summaries: PostSummary[] = entries.map((source, index) => ({
    slug: source.slug,
    locale: source.locale,
    title: source.title,
    date: source.date,
    tags: source.tags,
    summary: source.summary,
    ...(source.cover ? { cover: source.cover } : {}),
    ...(source.altCover ? { altCover: source.altCover } : {}),
    ...(source.listCover ? { listCover: source.listCover } : {}),
    readingMinutes: estimateReadingMinutes(source.body),
    position: index + 1,
  }))

  const files = new Map<string, string>()
  const write = (name: string, value: unknown) => files.set(name, JSON.stringify(value))

  chunk(summaries, FILE_PAGE_SIZE).forEach((page, index) =>
    write(indexFile(index + 1), page),
  )

  // Tag lists hold indexes into `summaries`, ascending, so newest first.
  const byTag = new Map<string, number[]>()
  summaries.forEach((summary, index) => {
    for (const tag of summary.tags) {
      const list = byTag.get(tag) ?? []
      list.push(index)
      byTag.set(tag, list)
    }
  })
  const keys = new Set<string>()
  const tags: TagEntry[] = [...byTag]
    .map(([tag, list]) => {
      let key = tagKey(tag)
      while (keys.has(key)) key = `${key}-x`
      keys.add(key)
      chunk(list, FILE_PAGE_SIZE).forEach((page, index) =>
        write(
          tagFile(key, index + 1),
          page.map((at) => summaries[at]),
        ),
      )
      return { tag, key, count: list.length }
    })
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
  write(TAG_INDEX_FILE, tags)

  const byMonth = new Map<string, PostSummary[]>()
  for (const summary of summaries) {
    const month = summary.date.slice(0, 7)
    const list = byMonth.get(month) ?? []
    list.push(summary)
    byMonth.set(month, list)
  }
  const months: MonthEntry[] = [...byMonth].map(([month, list]) => {
    chunk(list, FILE_PAGE_SIZE).forEach((page, index) =>
      write(monthFile(month, index + 1), page),
    )
    return { month, count: list.length }
  })

  const keyOfTag = new Map(tags.map((entry) => [entry.tag, entry.key]))
  const shards = new Map<string, Map<string, number[]>>()
  for (const summary of summaries) {
    const words = tokenize(
      [summary.title, ...summary.tags, ...summary.tags.map(tagLabel)].join(' '),
    )
    const tagTokens = summary.tags.map((tag) =>
      tagToken(keyOfTag.get(tag) ?? tagKey(tag)),
    )
    for (const token of new Set([...words, ...tagTokens])) {
      const shard = shards.get(shardOf(token)) ?? new Map<string, number[]>()
      shards.set(shardOf(token), shard)
      const positions = shard.get(token) ?? []
      if (positions.length < TOKEN_POSITION_CAP) positions.push(summary.position)
      shard.set(token, positions)
    }
  }
  for (const [key, shard] of shards) write(searchFile(key), Object.fromEntries(shard))

  // Related entries come from each shared tag's neighbours by date, not an all-pairs scan.
  const relatedOf = (index: number) => {
    const scores = new Map<number, number>()
    for (const tag of summaries[index].tags) {
      const list = byTag.get(tag) ?? []
      let low = 0
      let high = list.length - 1
      while (low < high) {
        const mid = (low + high) >> 1
        if (list[mid] < index) low = mid + 1
        else high = mid
      }
      for (
        let at = Math.max(0, low - RELATED_WINDOW);
        at <= Math.min(list.length - 1, low + RELATED_WINDOW);
        at += 1
      ) {
        if (list[at] !== index) scores.set(list[at], (scores.get(list[at]) ?? 0) + 1)
      }
    }
    return [...scores]
      .sort((a, b) => b[1] - a[1] || Math.abs(a[0] - index) - Math.abs(b[0] - index))
      .slice(0, RELATED)
      .map(([at]) => summaries[at])
  }

  const hash = createHash('sha1')
  entries.forEach((source, index) => {
    const detail: PostDetail = {
      ...summaries[index],
      html: renderMarkdown(source.body),
      newer: summaries[index - 1]?.slug ?? null,
      older: summaries[index + 1]?.slug ?? null,
      related: relatedOf(index),
    }
    write(postFile(source.slug), detail)
    hash
      .update(source.slug)
      .update(source.locale)
      .update(source.date)
      .update(source.title)
      .update(source.body)
  })

  const manifest: JournalManifest = {
    version: hash.digest('hex').slice(0, VERSION_LENGTH),
    total: summaries.length,
    filePageSize: FILE_PAGE_SIZE,
    latest: summaries.slice(0, LATEST),
    oldest: summaries.at(-1)?.slug ?? null,
    tags: tags.slice(0, TOP_TAGS),
    tagTotal: tags.length,
    months: months.sort((a, b) => b.month.localeCompare(a.month)),
  }

  return { manifest, files }
}
