import type { PostSummary } from '@/shared/posts'
import { COMMON } from '@landing/content/common'
import { formatDate, formatReadingTime } from '@landing/lib/format/format'

type PostMetaLineProps = {
  post: Pick<PostSummary, 'date' | 'readingMinutes'>
  className: string
}

/** A post's date and reading time. */
export const PostMetaLine = ({ post, className }: PostMetaLineProps) => (
  <p className={className}>
    <time dateTime={post.date}>{formatDate(post.date)}</time>
    <span aria-hidden="true">{COMMON.metaSeparator}</span>
    {formatReadingTime(post.readingMinutes)}
  </p>
)
