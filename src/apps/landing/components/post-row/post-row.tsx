import './post-row.sass'

import { Link } from 'react-router-dom'

import type { PostSummary } from '@/shared/posts'
import { ArrowRightIcon } from '@landing/components/icons/icons'
import { BLOG } from '@landing/content/blog'
import { formatDate, formatReadingTime } from '@landing/content/format'

type PostRowProps = {
  post: PostSummary
}

/** One full-width entry in the `/blog` list: copy on the left, the post's `listCover` scene on the right. */
export const PostRow = ({ post }: PostRowProps) => (
  <article className="post-row">
    {post.listCover && (
      <div
        className="post-row__art"
        aria-hidden="true">
        <img
          src={post.listCover}
          alt=""
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
        />
      </div>
    )}
    <div className="post-row__body">
      <p className="post-row__meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true"> · </span>
        {formatReadingTime(post.readingMinutes)}
      </p>
      <h2 className="post-row__title">
        <Link
          to={`/blog/${encodeURIComponent(post.slug)}`}
          className="post-row__link">
          {post.title}
        </Link>
      </h2>
      {post.summary && <p className="post-row__summary">{post.summary}</p>}
      <div className="post-row__footer">
        {post.tags.length > 0 && (
          <ul
            className="post-row__tags"
            aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <span
          className="post-row__cue"
          aria-hidden="true">
          {BLOG.read}
          <ArrowRightIcon />
        </span>
      </div>
    </div>
  </article>
)

/** Placeholder with the row's footprint, art box included, while a page of posts loads. */
export const PostRowSkeleton = () => (
  <div
    className="post-row post-row--skeleton"
    aria-hidden="true">
    <span className="post-row__art" />
    <span className="post-row__body">
      <span className="post-row__bar post-row__bar--short" />
      <span className="post-row__bar post-row__bar--title" />
      <span className="post-row__bar" />
      <span className="post-row__bar" />
    </span>
  </div>
)
