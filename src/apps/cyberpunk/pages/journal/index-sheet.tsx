import { Suspense, use, useDeferredValue, useEffect, useState } from 'react'

import { tagLabel } from '@/shared/i18n/shared-messages'
import { PlateCard, PlateCardSkeleton } from '@cyberpunk/components'
import { SEARCH_DEBOUNCE_MS } from '@cyberpunk/constants/timing'
import { JOURNAL } from '@cyberpunk/constants/ui'
import { CHROME } from '@cyberpunk/content/chrome'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import {
  fetchPositions,
  fetchRange,
  formatCount,
  getJournalManifest,
  type PostSummary,
  searchEntries,
} from '@cyberpunk/services'

import { JournalErrorBoundary } from './journal-error-boundary'
import { JournalPager } from './journal-pager'
import { paginate, useTagEntry } from './journal-paging'
import type { JournalQuery, UpdateQuery } from './journal-query'

const TEXT = artbookMessages.get().journal

const SkeletonGrid = () => (
  <div className="journal__grid">
    {Array.from({ length: JOURNAL.skeletonCards }, (_, index) => (
      <PlateCardSkeleton key={index} />
    ))}
  </div>
)

type ResultsProps = JournalQuery & { onPage: (page: number) => void }

const Results = ({
  items,
  total,
  page,
  empty,
  onPage,
}: {
  items: readonly PostSummary[]
  total: number
  page: number
  empty: string
  onPage: (page: number) => void
}) => {
  const { pages, start } = paginate(total, page)

  if (total === 0) return <p className="sheet-text">{empty}</p>

  return (
    <>
      <p
        className="journal__count"
        role="status">
        {formatCount(start + 1)}–{formatCount(start + items.length)} {CHROME.of}{' '}
        {formatCount(total)}
      </p>
      <div className="journal__grid">
        {items.map((post) => (
          <PlateCard
            key={post.slug}
            post={post}
          />
        ))}
      </div>
      <JournalPager
        page={page}
        pages={pages}
        onPage={onPage}
      />
    </>
  )
}

const SearchResults = ({ q, tag, page, onPage }: ResultsProps) => {
  const tagEntry = useTagEntry(tag)
  const matches = use(searchEntries(q, tag ? (tagEntry?.key ?? tag) : null))
  const { current, start } = paginate(matches.length, page)
  const items = use(fetchPositions(matches.slice(start, start + JOURNAL.cardsPerPage)))

  return (
    <Results
      items={items}
      total={matches.length}
      page={current}
      empty={TEXT.noMatch}
      onPage={onPage}
    />
  )
}

const IndexResults = ({ tag, page, onPage }: ResultsProps) => {
  const entry = useTagEntry(tag)
  const total = tag ? (entry?.count ?? 0) : getJournalManifest().total
  const { current, start } = paginate(total, page)
  const items = use(
    fetchRange(
      entry ? { kind: 'tag', key: entry.key } : { kind: 'all' },
      start,
      Math.min(JOURNAL.cardsPerPage, total - start),
    ),
  )

  return (
    <Results
      items={items}
      total={total}
      page={current}
      empty={TEXT.noneOnFrequency}
      onPage={onPage}
    />
  )
}

/** The journal index: a search field, then the matching entries a page at a time. */
export const IndexSheet = ({
  query,
  update,
}: {
  query: JournalQuery
  update: UpdateQuery
}) => {
  const [draft, setDraft] = useState(query.q)
  const [seen, setSeen] = useState(query.q)
  // Back and Forward change the URL under the field, so the draft follows it.
  if (query.q !== seen) {
    setSeen(query.q)
    setDraft(query.q)
  }

  // Previous results stay on screen while the next page or search loads behind them.
  const q = useDeferredValue(query.q)
  const tag = useDeferredValue(query.tag)
  const page = useDeferredValue(query.page)

  // Typing settles into the URL after a pause; the URL stays the source of truth for results.
  useEffect(() => {
    if (draft === query.q) return
    const timer = window.setTimeout(
      () => update({ q: draft, page: 1 }, true),
      SEARCH_DEBOUNCE_MS,
    )
    return () => window.clearTimeout(timer)
  }, [draft, query.q, update])

  const onPage = (next: number) => update({ page: next })
  const settled = { q, tag, page }
  const resetKey = `${q}|${tag}|${page}`

  return (
    <>
      <form
        className="journal__search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          update({ q: draft, page: 1 })
        }}>
        <label>
          <span className="journal__search-label">{TEXT.search}</span>
          <input
            type="search"
            value={draft}
            placeholder={TEXT.searchHint}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        {query.tag && (
          <button
            type="button"
            className="journal__clear"
            onClick={() => update({ tag: null, page: 1 })}>
            {TEXT.clear} #{tagLabel(query.tag)}
          </button>
        )}
      </form>
      <JournalErrorBoundary resetKey={resetKey}>
        <Suspense fallback={<SkeletonGrid />}>
          {settled.q.trim() ? (
            <SearchResults
              {...settled}
              onPage={onPage}
            />
          ) : (
            <IndexResults
              {...settled}
              onPage={onPage}
            />
          )}
        </Suspense>
      </JournalErrorBoundary>
    </>
  )
}
