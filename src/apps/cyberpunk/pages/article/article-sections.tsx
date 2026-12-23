import { langOf } from '@/shared/i18n/active-locale'
import { PlateCard, TagChips } from '@cyberpunk/components'
import { CHROME } from '@cyberpunk/content/chrome'
import { formatSpreadPosition, JOURNAL_INDEX } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatCount, formatPostDate, type PostDetail } from '@cyberpunk/services'

const { article: TEXT, labels: LABELS } = artbookMessages.get()

type PostProps = { post: PostDetail }

export const ArticleEntry = ({ post }: PostProps) => (
  <>
    {langOf(post.locale) && <p className="status-tag">{TEXT.untranslated}</p>}
    <p
      className="sheet-text sheet-text--lead"
      lang={langOf(post.locale)}>
      {post.summary}
    </p>
    <div
      className="prose"
      lang={langOf(post.locale)}
      dangerouslySetInnerHTML={{ __html: post.html }}
    />
  </>
)

export const ArticleMetadata = ({ post, total }: PostProps & { total: number }) => (
  <dl className="data-rows">
    <dt>{TEXT.filed}</dt>
    <dd>
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
    </dd>
    <dt>{TEXT.readTime}</dt>
    <dd>{TEXT.minutes(post.readingMinutes)}</dd>
    <dt>{CHROME.spread}</dt>
    <dd>{formatSpreadPosition(JOURNAL_INDEX)}</dd>
    <dt>{TEXT.plate}</dt>
    <dd>
      {formatCount(post.position)} {CHROME.of} {formatCount(total)}
    </dd>
    {post.tags.length > 0 && (
      <>
        <dt>{LABELS.tags}</dt>
        <dd>
          <TagChips items={post.tags} />
        </dd>
      </>
    )}
  </dl>
)

export const ArticleRelated = ({ post }: PostProps) =>
  post.related.length === 0 ? (
    <p className="sheet-text">{TEXT.noRelated}</p>
  ) : (
    <div className="article__related">
      {post.related.map((item) => (
        <PlateCard
          key={item.slug}
          post={item}
          compact
        />
      ))}
    </div>
  )
