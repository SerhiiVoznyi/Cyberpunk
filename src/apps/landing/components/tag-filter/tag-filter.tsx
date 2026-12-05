import './tag-filter.sass'

import type { TagEntry } from '@/shared/posts'

type TagFilterProps = {
  tags: readonly TagEntry[]
  /** The selected tag's key, or `null` for all posts. */
  selected: string | null
  onSelect: (key: string | null) => void
}

export const TagFilter = ({ tags, selected, onSelect }: TagFilterProps) => (
  <ul
    className="tag-filter"
    aria-label="Filter by tag">
    <li>
      <button
        type="button"
        className="tag-filter__chip"
        aria-pressed={selected === null}
        onClick={() => onSelect(null)}>
        All
      </button>
    </li>
    {tags.map((tag) => (
      <li key={tag.key}>
        <button
          type="button"
          className="tag-filter__chip"
          aria-pressed={selected === tag.key}
          onClick={() => onSelect(selected === tag.key ? null : tag.key)}>
          {tag.tag}
          <span className="tag-filter__count">
            <span className="visually-hidden">, </span>
            {tag.count}
            <span className="visually-hidden"> {tag.count === 1 ? 'post' : 'posts'}</span>
          </span>
        </button>
      </li>
    ))}
  </ul>
)
