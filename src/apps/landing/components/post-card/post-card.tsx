import './post-card.sass'

import { Link } from 'react-router-dom'

import type { PostSummary } from '@/shared/posts'
import { formatDate, formatReadingTime } from '@landing/content/format'

type PostCardProps = {
  post: PostSummary
  /** The card title's level, one below the section heading it sits under. */
  headingLevel: 2 | 3
  /** Show the post's `listCover` scene as the card header (home "Latest writing"). */
  withArt?: boolean
}

export const PostCard = ({ post, headingLevel, withArt = false }: PostCardProps) => {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const art = withArt ? post.listCover : undefined

  return (
    <article className={art ? 'post-card post-card--art' : 'post-card'}>
      {art && (
        <div
          className="post-card__art"
          aria-hidden="true">
          <img
            src={art}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <p className="post-card__meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true"> · </span>
        {formatReadingTime(post.readingMinutes)}
      </p>
      <Heading className="post-card__title">
        <Link
          to={`/blog/${encodeURIComponent(post.slug)}`}
          className="post-card__link">
          {post.title}
        </Link>
      </Heading>
      {post.summary && <p className="post-card__summary">{post.summary}</p>}
      {post.tags.length > 0 && (
        <ul
          className="post-card__tags"
          aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

/** Placeholder with the card's footprint while a page of posts loads. */
export const PostCardSkeleton = () => (
  <div
    className="post-card post-card--skeleton"
    aria-hidden="true">
    <span className="post-card__bar post-card__bar--short" />
    <span className="post-card__bar" />
    <span className="post-card__bar" />
  </div>
)
