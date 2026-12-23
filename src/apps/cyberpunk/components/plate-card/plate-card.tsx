import './plate-card.sass'

import { useHref } from 'react-router-dom'

import { cssVars, cx } from '@/shared/dom/style'
import { langOf } from '@/shared/i18n/active-locale'
import { tagLabel } from '@/shared/i18n/shared-messages'
import { entryPath, readModePath } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatPostDate, pad2, type PostSummary } from '@cyberpunk/services'

import { EntryLink } from '../entry-link/entry-link'
import { prefetchOnIntent } from '../entry-link/prefetch-on-intent'

const TEXT = artbookMessages.get().article

type PlateCardProps = {
  post: PostSummary
  compact?: boolean
  className?: string
}

export const PlateCard = ({ post, compact = false, className }: PlateCardProps) => {
  const art = post.altCover ?? post.cover
  const altArt = Boolean(post.altCover)
  // A plain anchor (new tab) skips the router, so resolve the mounted base path here.
  const readModeHref = useHref(readModePath(post.slug))

  return (
    <article
      className={cx('plate-card', compact && 'plate-card--compact', className)}
      style={cssVars({ '--plate-src': art ? `url('${art}')` : 'none' })}>
      <EntryLink
        to={entryPath(post.slug)}
        slug={post.slug}
        className="plate-card__link">
        {!compact && art && (
          <span
            className={cx('plate-card__art', altArt && 'plate-card__art--alt')}
            aria-hidden="true"
          />
        )}
        <span className="plate-card__meta">
          <span>{TEXT.plateCard(pad2(post.position))}</span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span>{TEXT.minutes(post.readingMinutes).toUpperCase()}</span>
        </span>
        <h3
          className="plate-card__title"
          lang={langOf(post.locale)}>
          {post.title}
        </h3>
        {!compact && (
          <p
            className="plate-card__summary"
            lang={langOf(post.locale)}>
            {post.summary}
          </p>
        )}
        {!compact && post.tags.length > 0 && (
          <span className="plate-card__tags">
            {post.tags.map((tag) => (
              <span key={tag}>#{tagLabel(tag)}</span>
            ))}
          </span>
        )}
      </EntryLink>
      {!compact && (
        <a
          href={readModeHref}
          className="plate-card__read"
          target="_blank"
          rel="noreferrer"
          aria-label={TEXT.readModeLabel(post.title)}
          {...prefetchOnIntent(post.slug)}>
          <i
            className="las la-book-open"
            aria-hidden="true"
          />
          {TEXT.readMode}
        </a>
      )}
    </article>
  )
}

/** Placeholder with the card's footprint while a page of entries loads. */
export const PlateCardSkeleton = ({ compact = false }: { compact?: boolean }) => (
  <div
    className={cx('plate-card', 'plate-card--skeleton', compact && 'plate-card--compact')}
    aria-hidden="true">
    <span className="plate-card__meta">
      <span>{TEXT.plateCard('--')}</span>
    </span>
    <span className="plate-card__bar" />
    <span className="plate-card__bar plate-card__bar--short" />
  </div>
)
