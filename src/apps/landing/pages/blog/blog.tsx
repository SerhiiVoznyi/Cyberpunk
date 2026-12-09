import './blog.sass'

import { Suspense, use, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import {
  fetchRange,
  fetchTagIndex,
  getJournalManifest,
  type JournalSource,
  type TagEntry,
} from '@/shared/posts'
import { ErrorBoundary } from '@landing/components/error-boundary/error-boundary'
import { useCanonical } from '@landing/components/page-meta/use-canonical'
import { useMetaDescription } from '@landing/components/page-meta/use-meta-description'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { PostRow, PostRowSkeleton } from '@landing/components/post-row/post-row'
import { TagFilter } from '@landing/components/tag-filter/tag-filter'
import { BLOG } from '@landing/content/blog'

type SelectTag = (key: string | null) => void

const Skeletons = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <li key={index}>
      <PostRowSkeleton />
    </li>
  ))

const PostRange = ({ source, start }: { source: JournalSource; start: number }) => {
  const posts = use(fetchRange(source, start, BLOG.pageSize))
  return posts.map((post) => (
    <li
      key={post.slug}
      className="landing-reveal">
      <PostRow post={post} />
    </li>
  ))
}

const byKey = (key: string) => (entry: TagEntry) => entry.key === key

// Tags past the manifest's top list resolve through the full index, fetched only for them.
const usePostTotal = (tag: string | null) => {
  const manifest = getJournalManifest()
  if (!tag) return manifest.total
  const entry = manifest.tags.find(byKey(tag)) ?? use(fetchTagIndex()).find(byKey(tag))
  return entry?.count ?? 0
}

const PostList = ({ tag, onSelect }: { tag: string | null; onSelect: SelectTag }) => {
  const [pages, setPages] = useState(1)
  const total = usePostTotal(tag)
  const source: JournalSource = tag ? { kind: 'tag', key: tag } : { kind: 'all' }

  if (total === 0) {
    return (
      <div className="blog__empty">
        <p>{tag ? BLOG.emptyTag : BLOG.empty}</p>
        {tag && (
          <button
            type="button"
            className="landing-button landing-button--secondary"
            onClick={() => onSelect(null)}>
            {BLOG.showAll}
          </button>
        )}
      </div>
    )
  }

  const shown = Math.min(pages * BLOG.pageSize, total)

  return (
    <>
      <ol className="blog__list">
        {Array.from({ length: pages }, (_, page) => (
          <Suspense
            key={page}
            fallback={
              <Skeletons count={Math.min(BLOG.pageSize, total - page * BLOG.pageSize)} />
            }>
            <PostRange
              source={source}
              start={page * BLOG.pageSize}
            />
          </Suspense>
        ))}
      </ol>
      <div className="blog__more">
        <p
          className="blog__status"
          role="status">
          {BLOG.status(shown, total)}
        </p>
        {shown < total && (
          <button
            type="button"
            className="landing-button landing-button--secondary"
            onClick={() => setPages((count) => count + 1)}>
            {BLOG.loadMore}
          </button>
        )}
      </div>
    </>
  )
}

const LoadError = ({ retry }: { retry: () => void }) => (
  <div
    className="blog__empty"
    role="alert">
    <p>{BLOG.error}</p>
    <button
      type="button"
      className="landing-button landing-button--secondary"
      onClick={retry}>
      {BLOG.retry}
    </button>
  </div>
)

const chipsFor = (selected: string | null) => {
  const { tags } = getJournalManifest()
  const chips = tags.slice(0, BLOG.tagChips)
  const extra = selected ? tags.find(byKey(selected)) : undefined
  return extra && !chips.includes(extra) ? [...chips, extra] : chips
}

export const BlogPage = () => {
  const [params, setParams] = useSearchParams()
  const tag = params.get('tag')
  const chips = chipsFor(tag)
  useMetaDescription(BLOG.description)
  useCanonical('/blog')

  // Each choice is a history entry, so Back undoes a filter step.
  const select: SelectTag = (key) => setParams(key ? { tag: key } : {})

  return (
    <PageShell className="blog">
      <title>{`${BLOG.title} — Serhii Voznyi`}</title>
      <div className="landing-column landing-column--wide">
        <header className="blog__header">
          <p className="landing-section__kicker landing-section__kicker--display">
            {BLOG.kicker}
          </p>
          <h1 className="landing-section__title blog__title">{BLOG.heading}</h1>
          <p className="landing-section__intro">{BLOG.intro}</p>
        </header>
        {chips.length > 0 && (
          <TagFilter
            tags={chips}
            selected={tag}
            onSelect={select}
          />
        )}
        <ErrorBoundary fallback={(retry) => <LoadError retry={retry} />}>
          <Suspense
            fallback={
              <ol className="blog__list">
                <Skeletons count={3} />
              </ol>
            }>
            <PostList
              key={tag ?? ''}
              tag={tag}
              onSelect={select}
            />
          </Suspense>
        </ErrorBoundary>
      </div>
    </PageShell>
  )
}
