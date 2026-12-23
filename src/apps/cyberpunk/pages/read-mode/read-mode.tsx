import './read-mode.sass'

import { Suspense, use } from 'react'
import { Link, useParams } from 'react-router-dom'

import { langOf } from '@/shared/i18n/active-locale'
import { pageTitle } from '@/shared/site'
import { CyanPill, DisplayTitle, HazardRule, TagChips } from '@cyberpunk/components'
import { CHROME } from '@cyberpunk/content/chrome'
import { PROFILE } from '@cyberpunk/content/profile'
import {
  entryPath,
  JOURNAL_INDEX,
  readModePath,
  SPREADS,
} from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { fetchPost, formatPostDate, formatReadingTime } from '@cyberpunk/services'

const { article: TEXT, labels: LABELS } = artbookMessages.get()

const JOURNAL_PATH = SPREADS[JOURNAL_INDEX].path

const ReadModeLoading = () => (
  <div
    className="read-mode__sheet read-mode__sheet--loading"
    role="status">
    <p className="read-mode__kicker">
      {TEXT.kicker} // {TEXT.decrypting}
    </p>
    <span className="read-mode__bar" />
    <span className="read-mode__bar read-mode__bar--short" />
  </div>
)

const ReadModeMissing = () => (
  <div className="read-mode__sheet">
    <title>{pageTitle(TEXT.missingTitle)}</title>
    <p className="read-mode__kicker read-mode__kicker--red">
      {TEXT.missingKicker}
    </p>
    <DisplayTitle
      lines={[CHROME.signalLost]}
      size="md"
      tone="ink"
      className="read-mode__title"
    />
    <p className="read-mode__lead">
      {TEXT.missingText}
    </p>
    <CyanPill
      to={JOURNAL_PATH}
      icon="la-book"
      tone="yellow">
      {TEXT.openJournal}
    </CyanPill>
  </div>
)

const ReadModeContent = ({ slug }: { slug: string }) => {
  const post = use(fetchPost(slug))
  if (!post) return <ReadModeMissing />
  const lang = langOf(post.locale)

  return (
    <article className="read-mode__sheet">
      <title>{pageTitle(post.title)}</title>
      <header className="read-mode__header">
        <p className="read-mode__kicker">
          {TEXT.kicker} //{' '}
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>{' '}
          // {formatReadingTime(post.readingMinutes)}
        </p>
        <DisplayTitle
          lines={[post.title]}
          size="md"
          tone="ink"
          className="read-mode__title"
        />
        {post.tags.length > 0 && (
          <TagChips
            items={post.tags}
            label={LABELS.tags}
          />
        )}
        {lang && <p className="read-mode__kicker">{TEXT.untranslated}</p>}
        <p
          className="read-mode__lead"
          lang={lang}>
          {post.summary}
        </p>
      </header>
      <HazardRule
        tone="ink"
        className="read-mode__rule"
      />
      <div
        className="prose read-mode__prose"
        lang={lang}
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      {(post.newer || post.older) && (
        <nav
          className="read-mode__pager"
          aria-label={TEXT.more}>
          {post.newer && (
            <Link
              to={readModePath(post.newer)}
              className="read-mode__turn"
              rel="prev">
              <i
                className="las la-arrow-left"
                aria-hidden="true"
              />
              {TEXT.newer}
            </Link>
          )}
          {post.older && (
            <Link
              to={readModePath(post.older)}
              className="read-mode__turn read-mode__turn--older"
              rel="next">
              {TEXT.older}
              <i
                className="las la-arrow-right"
                aria-hidden="true"
              />
            </Link>
          )}
        </nav>
      )}
    </article>
  )
}

const ReadMode = ({ slug }: { slug: string }) => (
  <div className="read-mode">
    <header className="read-mode__topbar">
      <Link
        to={JOURNAL_PATH}
        className="read-mode__brand">
        {PROFILE.name} <span aria-hidden="true">//</span> <span>{TEXT.readMode}</span>
      </Link>
      <CyanPill
        to={entryPath(slug)}
        icon="la-layer-group">
        {TEXT.artbookView}
      </CyanPill>
    </header>
    <main className="read-mode__main">
      <Suspense fallback={<ReadModeLoading />}>
        <ReadModeContent slug={slug} />
      </Suspense>
    </main>
  </div>
)

export const ReadModePage = () => {
  const { slug = '' } = useParams()

  // Keyed so turning to another entry remounts the scroll container at the top.
  return (
    <ReadMode
      key={slug}
      slug={slug}
    />
  )
}
