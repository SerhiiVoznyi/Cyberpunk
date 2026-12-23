import { useEffect } from 'react'

import { SITE_URL } from '@/shared/constants/site'
import { getLocale } from '@/shared/i18n/active-locale'
import { type Locale, localizedPath } from '@/shared/i18n/locale'
import { CANONICAL_SELECTOR, META_DESCRIPTION_SELECTOR } from '@landing/constants/dom'

/** Sets one attribute of the single head tag `selector` finds, and restores it on leave. */
const useHeadAttribute = (
  selector: string,
  attribute: 'href' | 'content',
  value: string,
) => {
  useEffect(() => {
    const tag = document.querySelector(selector)
    if (!tag) return undefined
    const previous = tag.getAttribute(attribute) ?? ''
    tag.setAttribute(attribute, value)
    return () => {
      tag.setAttribute(attribute, previous)
    }
  }, [selector, attribute, value])
}

type PageMeta = {
  description: string
  /** Root-relative; query strings such as `?tag=` are left out, since they filter the same page. */
  path: string
  /** The language of the page's text, when it fell back from the active one. */
  locale?: Locale
}

/**
 * Points the document's description and canonical link (from index.html) at this page. Rendering
 * second tags instead would leave crawlers two to choose from.
 */
export const usePageMeta = ({ description, path, locale = getLocale() }: PageMeta) => {
  useHeadAttribute(META_DESCRIPTION_SELECTOR, 'content', description)
  useHeadAttribute(CANONICAL_SELECTOR, 'href', `${SITE_URL}${localizedPath(locale, path)}`)
}
