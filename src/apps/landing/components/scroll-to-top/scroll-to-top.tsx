import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

import { SECTION_HEADING_SELECTOR } from '@landing/constants/dom'

/**
 * BrowserRouter keeps the scroll position across pages: a new page starts at the top, and a link to
 * `/#section` scrolls to that section and moves focus to its heading. A query change on the same
 * page (the blog's tag filter) keeps the position.
 */
export const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation()
  const lastPathname = useRef<string | null>(null)

  useEffect(() => {
    const target = hash
      ? document.getElementById(decodeURIComponent(hash.slice(1)))
      : null
    if (target) {
      target.scrollIntoView({ block: 'start' })
      target
        .querySelector<HTMLElement>(SECTION_HEADING_SELECTOR)
        ?.focus({ preventScroll: true })
    } else if (lastPathname.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    lastPathname.current = pathname
  }, [pathname, hash, key])

  return null
}
