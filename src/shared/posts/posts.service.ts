import loaders from 'virtual:journal-manifests'

import { getLocale } from '../i18n/active-locale'
import type { Locale } from '../i18n/locale'
import {
  indexFile,
  journalDir,
  monthFile,
  postFile,
  searchFile,
  TAG_INDEX_FILE,
  tagFile,
} from './journal-layout'
import type {
  JournalManifest,
  MonthEntry,
  PostDetail,
  PostSummary,
  TagEntry,
} from './posts.types'
import { PromiseCache } from './promise-cache'
import { shardOf, tagToken, tokenize } from './search-tokens'

/** Files and query results kept in memory at once. */
const CACHE_LIMIT = 240
/** Matches a search resolves to at most. */
const SEARCH_LIMIT = 240

let loaded: JournalManifest | null = null

/** Loads a language's manifest; the platform awaits it before importing an app. */
export const loadJournal = async (locale: Locale) => {
  loaded = (await loaders[locale]()).default
}

export const getJournalManifest = () => {
  if (!loaded) throw new Error('[journal] loadJournal must finish before posts are read')
  return loaded
}

class JournalError extends Error {
  constructor(
    readonly status: number,
    file: string,
  ) {
    super(`[journal] ${file} answered ${status}`)
  }
}

// Static hosts may answer a missing file with the HTML shell, which fails to parse.
const isMissing = (error: unknown) =>
  (error instanceof JournalError && error.status === 404) || error instanceof SyntaxError

const cache = new PromiseCache(CACHE_LIMIT)

const load = <T>(file: string) =>
  cache.get<T>(file, async () => {
    const base = `${import.meta.env.BASE_URL}${journalDir(getLocale())}/`
    const response = await fetch(`${base}${file}?v=${getJournalManifest().version}`)
    if (!response.ok) throw new JournalError(response.status, file)
    return (await response.json()) as T
  })

/** Where a list of entries comes from: the whole journal, one tag, or one month. */
export type JournalSource =
  | { kind: 'all' }
  | { kind: 'tag'; key: string }
  | { kind: 'month'; month: MonthEntry['month'] }

const pageFile = (source: JournalSource, page: number) => {
  if (source.kind === 'tag') return tagFile(source.key, page)
  if (source.kind === 'month') return monthFile(source.month, page)
  return indexFile(page)
}

const sourceKey = (source: JournalSource) => {
  if (source.kind === 'tag') return `tag:${source.key}`
  if (source.kind === 'month') return `month:${source.month}`
  return 'all'
}

/** Entries `start` to `start + count` of a source, stitched from the paged files. */
export const fetchRange = (source: JournalSource, start: number, count: number) =>
  cache.get(`range:${sourceKey(source)}:${start}:${count}`, async () => {
    if (count <= 0) return [] as readonly PostSummary[]
    const size = getJournalManifest().filePageSize
    const first = Math.floor(start / size) + 1
    const last = Math.floor((start + count - 1) / size) + 1
    const pages = await Promise.all(
      Array.from({ length: last - first + 1 }, (_, index) =>
        load<readonly PostSummary[]>(pageFile(source, first + index)).catch((error) =>
          isMissing(error) ? [] : Promise.reject(error),
        ),
      ),
    )
    const offset = start - (first - 1) * size
    return pages.flat().slice(offset, offset + count)
  })

/** Summaries for exact positions, in the order given. */
export const fetchPositions = (positions: readonly number[]) =>
  cache.get(`at:${positions.join(',')}`, async () => {
    const size = getJournalManifest().filePageSize
    const pages = [...new Set(positions.map((position) => Math.ceil(position / size)))]
    const loaded = await Promise.all(
      pages.map((page) => load<readonly PostSummary[]>(indexFile(page))),
    )
    const byPosition = new Map(
      loaded.flat().map((summary) => [summary.position, summary]),
    )
    return positions.flatMap((position) => byPosition.get(position) ?? [])
  })

/**
 * Title and tag search: every query word must prefix-match a word of the entry, and `tagKey`
 * narrows to one tag. Resolves to matching positions, newest first, so only the visible page
 * of results is ever fetched.
 */
export const searchEntries = (query: string, tagKey?: string | null) => {
  const words = [...new Set(tokenize(query))]
  if (words.length === 0) return Promise.resolve([] as number[])
  const terms = [
    ...words.map((token) => ({ token, exact: false })),
    ...(tagKey ? [{ token: tagToken(tagKey), exact: true }] : []),
  ]

  return cache.get(`search:${words.join(' ')}:${tagKey ?? ''}`, async () => {
    const hits = await Promise.all(
      terms.map(async ({ token, exact }) => {
        const shard = await load<Record<string, number[]>>(
          searchFile(shardOf(token)),
        ).catch((error) => (isMissing(error) ? {} : Promise.reject(error)))
        const positions = new Set<number>()
        for (const [word, list] of Object.entries(shard)) {
          if (exact ? word === token : word.startsWith(token)) {
            list.forEach((position) => positions.add(position))
          }
        }
        return positions
      }),
    )
    const [narrowest, ...others] = hits.sort((a, b) => a.size - b.size)
    return [...narrowest]
      .filter((position) => others.every((set) => set.has(position)))
      .sort((a, b) => a - b)
      .slice(0, SEARCH_LIMIT)
  })
}

export const fetchTagIndex = () => load<readonly TagEntry[]>(TAG_INDEX_FILE)

/** A tag by its name or by its file-safe key. */
export type TagQuery = { tag: string } | { key: string }

/**
 * The entry for a tag in `entries`. Look in the manifest's top tags first and fall back to the
 * full index (`fetchTagIndex`) only when that misses, so most lookups never fetch.
 */
export const findTag = (entries: readonly TagEntry[], query: TagQuery) =>
  entries.find((entry) =>
    'tag' in query ? entry.tag === query.tag : entry.key === query.key,
  )

const postKey = (slug: string) => `post:${slug}`

/** One entry with its body and neighbours; resolves to `null` when the slug does not exist. */
export const fetchPost = (slug: string) =>
  cache.get(postKey(slug), () =>
    load<PostDetail>(postFile(encodeURIComponent(slug))).catch((error) =>
      isMissing(error) ? null : Promise.reject(error),
    ),
  )

/** An entry already loaded, without waiting; `undefined` when it has not been fetched yet. */
export const peekPost = (slug: string) => cache.peek<PostDetail | null>(postKey(slug))

export const prefetchPost = (slug: string) => {
  fetchPost(slug).catch(() => undefined)
}
