import './blog.sass'

import { Suspense, use, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { BLOG_PATH } from '@/shared/constants/routes'
import {
  fetchRange,
  fetchTagIndex,
  findTag,
  getJournalManifest,
  type JournalSource,
} from '@/shared/posts'
import { pageTitle } from '@/shared/site'
import { ErrorBoundary } from '@landing/components/error-boundary/error-boundary'
import { LoadError } from '@landing/components/load-error/load-error'
import { usePageMeta } from '@landing/components/page-meta/use-page-meta'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { PostRow, PostRowSkeleton } from '@landing/components/post-row/post-row'
import { TagFilter } from '@landing/components/tag-filter/tag-filter'
import { BLOG_PAGE_SIZE, BLOG_SKELETON_ROWS, BLOG_TAG_CHIPS } from '@landing/constants/ui'
import { BLOG } from '@landing/content/blog'

type SelectTag = (key: string | null) => void

const Skeletons = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <li key={index}>
      <PostRowSkeleton />
    </li>
  ))

const PostRange = ({ source, start }: { source: JournalSource; start: number }) => {
  const posts = use(fetchRange(source, start, BLOG_PAGE_SIZE))
  return posts.map((post) => (
    <li
      key={post.slug}
      className="landing-reveal">
      <PostRow post={post} />
    </li>
  ))
}

// Tags past the manifest's top list resolve through the full index, fetched only for them.
const usePostTotal = (key: string | null) => {
  const manifest = getJournalManifest()
  if (!key) return manifest.total
  const entry = findTag(manifest.tags, { key }) ?? findTag(use(fetchTagIndex()), { key })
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

  const shown = Math.min(pages * BLOG_PAGE_SIZE, total)

  return (
    <>
      <ol className="blog__list">
        {Array.from({ length: pages }, (_, page) => (
          <Suspense
            key={page}
            fallback={
              <Skeletons
                count={Math.min(BLOG_PAGE_SIZE, total - page * BLOG_PAGE_SIZE)}
              />
            }>
            <PostRange
              source={source}
              start={page * BLOG_PAGE_SIZE}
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

const chipsFor = (selected: string | null) => {
  const { tags } = getJournalManifest()
  const chips = tags.slice(0, BLOG_TAG_CHIPS)
  const extra = selected ? findTag(tags, { key: selected }) : undefined
  return extra && !chips.includes(extra) ? [...chips, extra] : chips
}

export const BlogPage = () => {
  const [params, setParams] = useSearchParams()
  const tag = params.get('tag')
  const chips = chipsFor(tag)
  usePageMeta({ description: BLOG.description, path: BLOG_PATH })

  // Each choice is a history entry, so Back undoes a filter step.
  const select: SelectTag = (key) => setParams(key ? { tag: key } : {})

  return (
    <PageShell className="blog">
      <title>{pageTitle(BLOG.title)}</title>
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
        <ErrorBoundary
          fallback={(retry) => (
            <LoadError
              className="blog__empty"
              message={BLOG.error}
              retryLabel={BLOG.retry}
              retry={retry}
            />
          )}>
          <Suspense
            fallback={
              <ol className="blog__list">
                <Skeletons count={BLOG_SKELETON_ROWS} />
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
