import './language-switch.sass'

import { useHref, useLocation } from 'react-router-dom'

import { getLocale } from '@/shared/i18n/active-locale'
import {
  LOCALE_META,
  LOCALES,
  splitLocale,
  switchLocalePath,
} from '@/shared/i18n/locale'
import { CHROME } from '@cyberpunk/content/chrome'

/** EN, UA, PL: plain links to this same spread in each language; a switch is a full page load. */
export const LanguageSwitch = () => {
  const { pathname, search, hash } = useLocation()
  // The router's own base path carries the mount point, so it is never spelled out here.
  const { path } = splitLocale(useHref(pathname))

  return (
    <div
      className="language-switch"
      role="group"
      aria-label={CHROME.language}>
      {LOCALES.map((locale) => (
        <a
          key={locale}
          href={`${switchLocalePath(locale, path)}${search}${hash}`}
          hrefLang={locale}
          lang={locale}
          className="language-switch__link"
          aria-label={LOCALE_META[locale].name}
          aria-current={locale === getLocale() ? 'true' : undefined}>
          {LOCALE_META[locale].short}
        </a>
      ))}
    </div>
  )
}
