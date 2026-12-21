import { useEffect } from 'react'

import { SITE_URL } from '@/shared/constants/site'

/**
 * Points the document's single `<link rel="canonical">` (from index.html) at this page's path,
 * and restores it on leave. Query strings such as `?tag=` are left out: they filter the same page.
 */
export const useCanonical = (path: string) => {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) return undefined
    const previous = link.href
    link.href = `${SITE_URL}${path}`
    return () => {
      link.href = previous
    }
  }, [path])
}
