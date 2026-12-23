import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin } from 'vite'

import { SITE_URL } from '../src/shared/constants/site'
import {
  DEFAULT_LOCALE,
  type Locale,
  LOCALE_META,
  LOCALES,
  localizedPath,
  splitLocale,
} from '../src/shared/i18n/locale'
import { HTML_TEXT, type TranslatedLocale } from './localized-html-text'

const INDEX = 'index.html'

const escapePattern = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Matches a phrase however the source file wraps it. */
const phrase = (english: string) =>
  new RegExp(english.split(/\s+/).map(escapePattern).join('\\s+'), 'g')

const replaceAll = (html: string, pattern: RegExp, text: string, what: string) => {
  if (!html.match(pattern)) {
    throw new Error(`[localized-html] index.html no longer contains: ${what}`)
  }
  return html.replace(pattern, () => text)
}

/** `index.html` with its head, structured data and no-JavaScript text in another language. */
export const localizeHtml = (html: string, locale: TranslatedLocale) => {
  const home = `${SITE_URL}${localizedPath(locale, '/')}`
  const { openGraph } = LOCALE_META[locale]
  const structural: [RegExp, string, string][] = [
    [/<html lang="en">/g, `<html lang="${locale}">`, 'the lang attribute'],
    [
      /(rel="canonical"\s+href=)"[^"]*"/g,
      `rel="canonical" href="${home}"`,
      'the canonical link',
    ],
    [
      /property="og:url"\s+content="[^"]*"/g,
      `property="og:url" content="${home}"`,
      'og:url',
    ],
    [
      /property="og:locale"\s+content="[^"]*"/g,
      `property="og:locale" content="${openGraph}"`,
      'og:locale',
    ],
    [/"inLanguage": "en"/g, `"inLanguage": "${locale}"`, 'inLanguage'],
  ]
  const localized = structural.reduce(
    (result, [pattern, text, what]) => replaceAll(result, pattern, text, what),
    html,
  )
  return HTML_TEXT.reduce(
    (result, text) => replaceAll(result, phrase(text.en), text[locale], text.en),
    localized,
  )
}

const isTranslated = (locale: Locale | null): locale is TranslatedLocale =>
  locale !== null && locale !== DEFAULT_LOCALE

/**
 * Crawlers and link previews read the served HTML, not the app. A build writes one shell per language
 * (`/uk/index.html`, `/pl/index.html`) that `server.js` picks by prefix; the dev server does the same
 * on the fly.
 */
export const localizedHtml = (): Plugin => ({
  name: 'localized-html',

  transformIndexHtml: {
    order: 'post',
    handler(html, { originalUrl, server }) {
      if (!server) return undefined
      const { locale } = splitLocale((originalUrl ?? '/').split('?')[0])
      return isTranslated(locale) ? localizeHtml(html, locale) : undefined
    },
  },

  async writeBundle(options) {
    const outDir = options.dir ?? 'dist'
    const html = await readFile(path.join(outDir, INDEX), 'utf8')
    await Promise.all(
      LOCALES.filter(isTranslated).map(async (locale) => {
        await mkdir(path.join(outDir, locale), { recursive: true })
        await writeFile(path.join(outDir, locale, INDEX), localizeHtml(html, locale))
      }),
    )
  },
})
