import { Suspense, use } from 'react'
import { Link } from 'react-router-dom'

import { tagLabel } from '@/shared/i18n/shared-messages'
import { fetchTagIndex, findTag, getJournalManifest } from '@/shared/posts'
import { TagList } from '@landing/components/tag-list/tag-list'
import { blogTagPath } from '@landing/constants/routes'

const plainTag = (tag: string) => <span className="post__tag">{tagLabel(tag)}</span>

// Tag pages are keyed by a file-safe name; top tags carry it in the manifest, the rest in tags.json.
const TagLinks = ({ tags }: { tags: readonly string[] }) => {
  const top = getJournalManifest().tags
  const all = tags.every((tag) => findTag(top, { tag })) ? top : use(fetchTagIndex())
  return (
    <TagList
      tags={tags}
      className="post__tags"
      renderTag={(tag) => {
        const key = findTag(all, { tag })?.key
        return key ? (
          <Link
            to={blogTagPath(key)}
            className="post__tag">
            {tagLabel(tag)}
          </Link>
        ) : (
          plainTag(tag)
        )
      }}
    />
  )
}

/** A post's tags, each linking to the blog filtered by it once its key is known. */
export const PostTags = ({ tags }: { tags: readonly string[] }) => (
  <Suspense
    fallback={
      <TagList
        tags={tags}
        className="post__tags"
        renderTag={plainTag}
      />
    }>
    <TagLinks tags={tags} />
  </Suspense>
)
