import { use } from 'react'

import { JOURNAL } from '@cyberpunk/constants/ui'
import { fetchTagIndex, findTag, getJournalManifest } from '@cyberpunk/services'

/** A page of `total` results: how many pages there are, the page shown, and where it starts. */
export const paginate = (total: number, page: number, size = JOURNAL.cardsPerPage) => {
  const pages = Math.max(1, Math.ceil(total / size))
  const current = Math.min(page, pages)
  return { pages, current, start: (current - 1) * size }
}

/** A tag's index entry by name; tags past the manifest's top list fetch the full index. */
export const useTagEntry = (tag: string | null) => {
  if (!tag) return undefined
  const { tags } = getJournalManifest()
  return findTag(tags, { tag }) ?? findTag(use(fetchTagIndex()), { tag })
}
