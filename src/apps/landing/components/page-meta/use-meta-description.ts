import { useEffect } from 'react'

/**
 * Points the document's single `<meta name="description">` (from index.html) at this page's text,
 * and restores it on leave. Rendering a second meta tag would leave crawlers two to choose from.
 */
export const useMetaDescription = (content: string) => {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) return undefined
    const previous = meta.content
    meta.content = content
    return () => {
      meta.content = previous
    }
  }, [content])
}
