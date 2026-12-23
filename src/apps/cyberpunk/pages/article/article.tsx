import './article.sass'
import './article.mobile.sass'

import { Suspense, use } from 'react'
import { useHref, useParams } from 'react-router-dom'

import { CyanPill, DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { readModePath } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { useReader } from '@cyberpunk/lib/reader'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'
import {
  fetchPost,
  formatPostDate,
  formatReadingTime,
  getJournalManifest,
} from '@cyberpunk/services'

import { SignalLostPage } from '../signal-lost/signal-lost'
import { ArticleEntry, ArticleMetadata, ArticleRelated } from './article-sections'
import { ARTICLE_SHEETS } from './article-sheets'

const TEXT = artbookMessages.get().article

/** The entry's art: a side plate on desktop, a dimmed backdrop on phones. */
const articlePlate = (src: string, desktop: 'glitch' | 'dim') => ({
  desktop: (
    <Plate
      src={src}
      depth={DEPTH.sidePlate}
      region="right"
      glitch={desktop === 'glitch'}
      tone={desktop === 'dim' ? 'dim' : undefined}
    />
  ),
  phone: (
    <Plate
      src={src}
      depth={DEPTH.backdrop}
      tone="dim"
    />
  ),
})

const ArticleLoading = () => {
  const plate = articlePlate(PLATES.night, 'dim')
  return (
    <Spread
      kind="split"
      block="article"
      desktop={{
        layers: plate.desktop,
        title: (
          <Layer
            depth={DEPTH.title}
            className="article__title">
            <p className="spread-kicker">
              {TEXT.kicker} // {TEXT.decrypting}
            </p>
            <DisplayTitle
              lines={[TEXT.loading]}
              size="md"
              spreadHeading
            />
          </Layer>
        ),
      }}
      phone={{
        layers: plate.phone,
        title: (
          <MobileHeader
            lines={[TEXT.loading]}
            clamp={2}
          />
        ),
      }}
    />
  )
}

const ArticleContent = ({ slug }: { slug: string }) => {
  const post = use(fetchPost(slug))
  const readModeHref = useHref(readModePath(slug))
  const { isPhone } = useReader()
  if (!post) return <SignalLostPage />

  const { total } = getJournalManifest()
  const plate = articlePlate(post.cover ?? PLATES.night, 'glitch')
  const readMode = (
    <CyanPill
      href={readModeHref}
      newTab
      icon="la-book-open">
      {TEXT.readMode}
    </CyanPill>
  )

  return (
    <Spread
      kind="split"
      block="article"
      sheets={{
        label: TEXT.sheetsLabel,
        items: [
          {
            meta: { ...ARTICLE_SHEETS.entry, teaser: post.summary },
            body: (
              <>
                {isPhone && (
                  <div className="article-m__actions">
                    <p className="article-m__filed">
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      <span aria-hidden="true"> // </span>
                      {formatReadingTime(post.readingMinutes)}
                    </p>
                    {readMode}
                  </div>
                )}
                <ArticleEntry post={post} />
              </>
            ),
            aside: <>{formatReadingTime(post.readingMinutes)}</>,
          },
          {
            meta: ARTICLE_SHEETS.metadata,
            body: (
              <ArticleMetadata
                post={post}
                total={total}
              />
            ),
          },
          { meta: ARTICLE_SHEETS.related, body: <ArticleRelated post={post} /> },
        ],
      }}
      desktop={{
        layers: plate.desktop,
        title: (
          <Layer
            depth={DEPTH.title}
            className="article__title">
            <p className="spread-kicker">
              {TEXT.kicker} //{' '}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
            <DisplayTitle
              lines={[post.title]}
              size="md"
              spreadHeading
            />
            <span className="article__read">{readMode}</span>
          </Layer>
        ),
        stack: { region: 'left' },
      }}
      phone={{
        layers: plate.phone,
        title: (
          <MobileHeader
            lines={[post.title]}
            clamp={2}
          />
        ),
      }}
    />
  )
}

export const ArticlePage = () => {
  const { slug = '' } = useParams()

  return (
    <Suspense fallback={<ArticleLoading />}>
      <ArticleContent
        key={slug}
        slug={slug}
      />
    </Suspense>
  )
}
