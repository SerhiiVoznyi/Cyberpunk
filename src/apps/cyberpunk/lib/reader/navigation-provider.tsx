import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { MAP_PATH } from '@cyberpunk/constants/routes'
import { entrySlugOf, findSpreadIndex, SPREADS } from '@cyberpunk/content/spreads'
import {
  fetchPost,
  getJournalManifest,
  peekPost,
  type PostDetail,
} from '@cyberpunk/services'

import { NavigationContext } from './navigation-context'
import { ReadingOrder } from './reading-order'

const journal = getJournalManifest()
const readingOrder = new ReadingOrder({
  newest: journal.latest[0]?.slug ?? null,
  oldest: journal.oldest,
})

// The entry on screen, from the cache the article page fills; the toolbar never suspends.
const useEntry = (slug: string | null) => {
  const [loaded, setLoaded] = useState<PostDetail | null>(null)

  useEffect(() => {
    if (slug === null) return
    let live = true
    fetchPost(slug)
      .then((post) => {
        if (live) setLoaded(post)
      })
      .catch(() => undefined)
    return () => {
      live = false
    }
  }, [slug])

  if (slug === null) return null
  if (loaded?.slug === slug) return loaded
  return peekPost(slug) ?? null
}

/** Where the reader is in the reading order, shared by every piece of chrome that pages. */
export const NavigationProvider = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const index = findSpreadIndex(pathname)
  const slug = entrySlugOf(pathname)
  const entry = useEntry(slug)

  const go = useCallback(
    (path: string | null) => {
      if (path !== null) navigate(path)
    },
    [navigate],
  )
  const goPrevious = useCallback(
    () => go(readingOrder.previous(pathname, entry)),
    [go, pathname, entry],
  )
  const goNext = useCallback(() => go(readingOrder.next(pathname, entry)), [go, pathname, entry])
  const goMap = useCallback(() => go(MAP_PATH), [go])

  const value = useMemo(
    () => ({
      index,
      total: SPREADS.length,
      spread: index >= 0 ? SPREADS[index] : undefined,
      entry:
        slug !== null && entry
          ? { position: entry.position, total: journal.total, title: entry.title }
          : null,
      hasPrevious: readingOrder.hasPrevious(pathname),
      hasNext: readingOrder.hasNext(pathname, entry),
      goPrevious,
      goNext,
      goMap,
    }),
    [index, slug, entry, pathname, goPrevious, goNext, goMap],
  )

  return <NavigationContext value={value}>{children}</NavigationContext>
}
