import { useId } from 'react'
import { useHref, useLocation } from 'react-router-dom'

import { getLocale } from '@/shared/i18n/active-locale'
import {
  LOCALE_META,
  LOCALES,
  splitLocale,
  switchLocalePath,
} from '@/shared/i18n/locale'
import { APPEARANCE } from '@landing/content/appearance'

/**
 * The language choice: plain links to this same page in each language, every one named in its own
 * language. Links rather than radios, because a switch reloads the page and arrow keys on radios
 * would do that at every step.
 */
export const LanguageLinks = () => {
  const { pathname, search, hash } = useLocation()
  const { path } = splitLocale(useHref(pathname))
  const labelId = useId()

  return (
    <div
      className="appearance__language"
      role="group"
      aria-labelledby={labelId}>
      <p
        id={labelId}
        className="appearance__legend">
        {APPEARANCE.language}
      </p>
      <div className="appearance__chips">
        {LOCALES.map((locale) => (
          <a
            key={locale}
            href={`${switchLocalePath(locale, path)}${search}${hash}`}
            hrefLang={locale}
            lang={locale}
            className="appearance__chip"
            aria-current={locale === getLocale() ? 'true' : undefined}>
            {LOCALE_META[locale].name}
          </a>
        ))}
      </div>
    </div>
  )
}
