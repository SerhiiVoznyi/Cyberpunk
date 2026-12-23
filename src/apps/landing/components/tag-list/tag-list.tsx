import type { ReactNode } from 'react'

import { tagLabel } from '@/shared/i18n/shared-messages'
import { COMMON } from '@landing/content/common'

type TagListProps = {
  tags: readonly string[]
  className: string
  /** Renders one tag; plain text by default. */
  renderTag?: (tag: string) => ReactNode
}

/** A post's tags as a labelled list. */
export const TagList = ({ tags, className, renderTag = tagLabel }: TagListProps) => (
  <ul
    className={className}
    aria-label={COMMON.tags}>
    {tags.map((tag) => (
      <li key={tag}>{renderTag(tag)}</li>
    ))}
  </ul>
)
