import './tag-filter.sass'

import { tagLabel } from '@/shared/i18n/shared-messages'
import type { TagEntry } from '@/shared/posts'
import { BLOG } from '@landing/content/blog'

type TagFilterProps = {
  tags: readonly TagEntry[]
  /** The selected tag's key, or `null` for all posts. */
  selected: string | null
  onSelect: (key: string | null) => void
}

export const TagFilter = ({ tags, selected, onSelect }: TagFilterProps) => (
  <ul
    className="tag-filter"
    aria-label={BLOG.filter.label}>
    <li>
      <button
        type="button"
        className="tag-filter__chip"
        aria-pressed={selected === null}
        onClick={() => onSelect(null)}>
        {BLOG.filter.all}
      </button>
    </li>
    {tags.map((tag) => (
      <li key={tag.key}>
        <button
          type="button"
          className="tag-filter__chip"
          aria-pressed={selected === tag.key}
          onClick={() => onSelect(selected === tag.key ? null : tag.key)}>
          {tagLabel(tag.tag)}
          <span className="tag-filter__count">
            <span className="visually-hidden">, </span>
            {tag.count}
            <span className="visually-hidden"> {BLOG.filter.count(tag.count)}</span>
          </span>
        </button>
      </li>
    ))}
  </ul>
)
