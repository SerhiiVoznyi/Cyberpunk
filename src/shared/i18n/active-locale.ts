import { DEFAULT_LOCALE, type Locale, LOCALE_META, localizedPath } from './locale'

// One language per page load: the platform sets it before either app is imported, and switching is a
// full page load, so modules may read it (and the loaded text) while they evaluate.
let active: Locale = DEFAULT_LOCALE

export const getLocale = () => active

export const setLocale = (locale: Locale) => {
  active = locale
}

/** The active language's tag for `Intl`. */
export const intlLocale = () => LOCALE_META[active].intl

/** A root-relative URL in the active language, for plain links that no router prefixes. */
export const localHref = (path: string) => localizedPath(active, path)

/** `lang` for text that may have fallen back to another language; unset when it matches the page. */
export const langOf = (locale: Locale) => (locale === active ? undefined : locale)
