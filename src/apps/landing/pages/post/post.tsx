import './post.sass'

import { Suspense, use } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  fetchPost,
  fetchTagIndex,
  getJournalManifest,
  type PostDetail,
} from '@/shared/posts'
import { ErrorBoundary } from '@landing/components/error-boundary/error-boundary'
import { ArrowRightIcon } from '@landing/components/icons/icons'
import { useCanonical } from '@landing/components/page-meta/use-canonical'
import { useMetaDescription } from '@landing/components/page-meta/use-meta-description'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { PostCard } from '@landing/components/post-card/post-card'
import { Prose } from '@landing/components/prose/prose'
import { BLOG } from '@landing/content/blog'
import { formatDate, formatReadingTime } from '@landing/content/format'

import { NotFoundContent } from '../not-found/not-found'

const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}`

const TagList = ({ tags }: { tags: readonly string[] }) => (
  <ul
    className="post__tags"
    aria-label="Tags">
    {tags.map((tag) => (
      <li key={tag}>
        <span className="post__tag">{tag}</span>
      </li>
    ))}
  </ul>
)

// Tag pages are keyed by a file-safe name; top tags carry it in the manifest, the rest in tags.json.
const TagLinks = ({ tags }: { tags: readonly string[] }) => {
  const top = getJournalManifest().tags
  const all = tags.every((tag) => top.some((entry) => entry.tag === tag))
    ? top
    : use(fetchTagIndex())
  return (
    <ul
      className="post__tags"
      aria-label="Tags">
      {tags.map((tag) => {
        const key = all.find((entry) => entry.tag === tag)?.key
        return (
          <li key={tag}>
            {key ? (
              <Link
                to={`/blog?tag=${encodeURIComponent(key)}`}
                className="post__tag">
                {tag}
              </Link>
            ) : (
              <span className="post__tag">{tag}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

// A component, so the hooks run only once the post (and its summary) has loaded.
const PostMeta = ({ slug, summary }: { slug: string; summary: string }) => {
  useMetaDescription(summary)
  useCanonical(postPath(slug))
  return null
}

const PostPager = ({ post }: { post: PostDetail }) =>
  post.newer || post.older ? (
    <nav
      className="post__pager"
      aria-label="More posts">
      {post.newer && (
        <Link
          to={postPath(post.newer)}
          className="landing-button landing-button--secondary"
          rel="prev">
          Newer post
        </Link>
      )}
      {post.older && (
        <Link
          to={postPath(post.older)}
          className="landing-button landing-button--secondary post__older"
          rel="next">
          Older post
        </Link>
      )}
    </nav>
  ) : null

const PostContent = ({ slug }: { slug: string }) => {
  const post = use(fetchPost(slug))
  if (!post) {
    return (
      <NotFoundContent
        title="Post not found"
        text="There is no post at this address. It may have moved, or the link was mistyped."
      />
    )
  }

  return (
    <article className="post landing-column">
      <title>{`${post.title} — Serhii Voznyi`}</title>
      <PostMeta
        slug={post.slug}
        summary={post.summary}
      />
      <Link
        to="/blog"
        className="post__back">
        All posts
      </Link>
      <header className="post__header">
        <p className="post__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true"> · </span>
          {formatReadingTime(post.readingMinutes)}
        </p>
        <h1 className="post__title">{post.title}</h1>
        {post.summary && <p className="post__lead">{post.summary}</p>}
        {post.tags.length > 0 && (
          <Suspense fallback={<TagList tags={post.tags} />}>
            <TagLinks tags={post.tags} />
          </Suspense>
        )}
      </header>
      {post.cover && (
        <img
          className="post__cover"
          src={post.cover}
          alt=""
          decoding="async"
        />
      )}
      <Prose html={post.html} />
      <p className="post__edition">
        <a
          href={`/cyberpunk${postPath(post.slug)}`}
          className="post__edition-link">
          {BLOG.edition}
          <ArrowRightIcon />
        </a>
      </p>
      <PostPager post={post} />
      {post.related.length > 0 && (
        <section
          className="post__related"
          aria-labelledby="related-title">
          <h2
            id="related-title"
            className="post__related-title">
            Related posts
          </h2>
          <ul className="post__related-list">
            {post.related.map((item) => (
              <li key={item.slug}>
                <PostCard
                  post={item}
                  headingLevel={3}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

const PostLoading = () => (
  <div
    className="post landing-column post--loading"
    role="status">
    <span className="visually-hidden">Loading post</span>
    <span
      className="post__bar post__bar--short"
      aria-hidden="true"
    />
    <span
      className="post__bar post__bar--title"
      aria-hidden="true"
    />
    <span
      className="post__bar"
      aria-hidden="true"
    />
  </div>
)

const PostError = ({ retry }: { retry: () => void }) => (
  <div
    className="post landing-column"
    role="alert">
    <p>This post could not be loaded. Check your connection and try again.</p>
    <button
      type="button"
      className="landing-button landing-button--secondary"
      onClick={retry}>
      Try again
    </button>
  </div>
)

export const PostPage = () => {
  const { slug = '' } = useParams()

  return (
    <PageShell className="post-page">
      <ErrorBoundary
        key={slug}
        fallback={(retry) => <PostError retry={retry} />}>
        <Suspense fallback={<PostLoading />}>
          <PostContent slug={slug} />
        </Suspense>
      </ErrorBoundary>
    </PageShell>
  )
}
