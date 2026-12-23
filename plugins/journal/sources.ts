import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { DEFAULT_LOCALE, type Locale } from '../../src/shared/i18n/locale'
import {
  type FrontmatterValue,
  parseFrontmatter,
} from '../../src/shared/posts/frontmatter'

export const POSTS_DIR = 'src/shared/content/posts'

export type Source = {
  file: string
  slug: string
  /** The language the text is in: the default one when the requested translation is missing. */
  locale: Locale
  title: string
  date: string
  tags: string[]
  summary: string
  cover?: string
  altCover?: string
  listCover?: string
  draft: boolean
  body: string
}

const asString = (value: FrontmatterValue | undefined) =>
  typeof value === 'string' ? value : ''

const asList = (value: FrontmatterValue | undefined) => {
  if (Array.isArray(value)) return value
  return typeof value === 'string' && value ? [value] : []
}

const readMarkdown = (file: string) => parseFrontmatter(readFileSync(file, 'utf8'))

/** A post's default-language file, which carries the facts every translation shares. */
const readOriginal = (dir: string, slug: string): Source | null => {
  const name = `${slug}/${DEFAULT_LOCALE}.md`
  const file = path.join(dir, name)
  if (!existsSync(file)) {
    console.error(`[journal] Skipping ${slug}: ${DEFAULT_LOCALE}.md is required.`)
    return null
  }
  const { data, body } = readMarkdown(file)
  const title = asString(data.title)
  const date = asString(data.date)
  if (!title || !date || Number.isNaN(Date.parse(date))) {
    console.error(`[journal] Skipping ${name}: "title" and a valid "date" are required.`)
    return null
  }
  return {
    file: name,
    slug,
    locale: DEFAULT_LOCALE,
    title,
    date,
    tags: asList(data.tags).map((tag) => tag.toLowerCase()),
    summary: asString(data.summary),
    cover: asString(data.cover) || undefined,
    altCover: asString(data.altCover) || undefined,
    listCover: asString(data.listCover) || undefined,
    draft: data.draft === true,
    body,
  }
}

/** The post in `locale`, or the original when there is no translation (or only a draft of one). */
const translate = (
  dir: string,
  original: Source,
  locale: Locale,
  includeDrafts: boolean,
): Source => {
  const name = `${original.slug}/${locale}.md`
  const file = path.join(dir, name)
  if (locale === DEFAULT_LOCALE || !existsSync(file)) return original

  const { data, body } = readMarkdown(file)
  if (data.draft === true && !includeDrafts) return original
  const title = asString(data.title)
  if (!title) {
    console.error(`[journal] Ignoring ${name}: "title" is required.`)
    return original
  }
  return {
    ...original,
    file: name,
    locale,
    title,
    summary: asString(data.summary) || original.summary,
    body,
  }
}

/** One source per post folder (`<slug>/en.md`, `<slug>/uk.md`, …), in `locale` where it exists. */
export const readSources = (
  dir: string,
  locale: Locale,
  includeDrafts: boolean,
): Source[] => {
  let slugs: string[]
  try {
    slugs = readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  } catch {
    return []
  }
  return slugs.flatMap((slug) => {
    const original = readOriginal(dir, slug)
    return original ? [translate(dir, original, locale, includeDrafts)] : []
  })
}

/** Newest first, with drafts only when asked for. */
export const orderSources = (sources: readonly Source[], includeDrafts: boolean) =>
  sources
    .filter((source) => includeDrafts || !source.draft)
    .sort(
      (a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug),
    )

/** The posts a production build publishes in a language, in journal order. */
export const publishedSources = (root: string, locale: Locale = DEFAULT_LOCALE) =>
  orderSources(readSources(path.join(root, POSTS_DIR), locale, false), false)
