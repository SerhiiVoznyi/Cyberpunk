// The site's languages and how a URL names one. Node-free and DOM-free: the build plugins, the platform
// and both apps import it. `index.html` repeats the prefixes and the storage key in its inline script.

/** Every language, the default first. Codes are BCP 47 languages: Ukrainian is `uk`, not `ua`. */
export const LOCALES = ['en', 'uk', 'pl'] as const

export type Locale = (typeof LOCALES)[number]

/** Lives at the unprefixed URLs, and stands in wherever a translation is missing. */
export const DEFAULT_LOCALE: Locale = 'en'

type LocaleMeta = {
  /** The language's own name, as its speakers write it. */
  name: string
  /** The short label on compact selectors. */
  short: string
  /** For `Intl` dates, numbers and plurals. */
  intl: string
  openGraph: string
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  en: { name: 'English', short: 'EN', intl: 'en-GB', openGraph: 'en_GB' },
  uk: { name: 'Українська', short: 'UA', intl: 'uk-UA', openGraph: 'uk_UA' },
  pl: { name: 'Polski', short: 'PL', intl: 'pl-PL', openGraph: 'pl_PL' },
}

/** sessionStorage: the language chosen in this tab. */
export const LOCALE_STORAGE_KEY = 'sv:locale'

/** Prefixes people type for a language whose code is something else. */
const ALIASES: Readonly<Record<string, Locale>> = { ua: 'uk' }

export const isLocale = (value: unknown): value is Locale =>
  LOCALES.some((locale) => locale === value)

export type LocalizedPath = {
  /** The language the path names, or `null` when it has no prefix. */
  locale: Locale | null
  /** The path without its language prefix; always starts with `/`. */
  path: string
}

/** Splits `/uk/blog` into its language and the path both apps route by. */
export const splitLocale = (pathname: string): LocalizedPath => {
  const first = pathname.split('/')[1] ?? ''
  const segment = first.toLowerCase()
  const locale = isLocale(segment) ? segment : (ALIASES[segment] ?? null)
  if (!locale) return { locale: null, path: pathname }
  return { locale, path: pathname.slice(first.length + 1) || '/' }
}

/** The prefix a language's URLs start with; empty for the default language. */
export const localePrefix = (locale: Locale) =>
  locale === DEFAULT_LOCALE ? '' : `/${locale}`

/** `/blog` in a language: `/blog`, `/uk/blog`, `/pl/blog`. The home page is `/uk`, without a slash. */
export const localizedPath = (locale: Locale, path: string) => {
  const prefix = localePrefix(locale)
  return path === '/' ? prefix || '/' : `${prefix}${path}`
}

/**
 * Where a language selector points. The default language keeps its explicit `/en` prefix here, so the
 * platform sees a choice (and stores it) instead of an unprefixed URL that would follow the stored one.
 */
export const switchLocalePath = (locale: Locale, path: string) =>
  path === '/' ? `/${locale}` : `/${locale}${path}`
