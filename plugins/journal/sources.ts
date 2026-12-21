import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import {
  type FrontmatterValue,
  parseFrontmatter,
} from '../../src/shared/posts/frontmatter'

export const POSTS_DIR = 'src/shared/content/posts'

export type Source = {
  file: string
  slug: string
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

export const readSources = (dir: string): Source[] => {
  let names: string[]
  try {
    names = readdirSync(dir).filter((name) => name.endsWith('.md'))
  } catch {
    return []
  }

  return names.flatMap((name) => {
    const file = path.join(dir, name)
    const { data, body } = parseFrontmatter(readFileSync(file, 'utf8'))
    const title = asString(data.title)
    const date = asString(data.date)
    if (!title || !date || Number.isNaN(Date.parse(date))) {
      console.error(
        `[journal] Skipping ${name}: "title" and a valid "date" are required.`,
      )
      return []
    }
    return [
      {
        file: name,
        slug: asString(data.slug) || name.replace(/\.md$/, ''),
        title,
        date,
        tags: asList(data.tags).map((tag) => tag.toLowerCase()),
        summary: asString(data.summary),
        cover: asString(data.cover) || undefined,
        altCover: asString(data.altCover) || undefined,
        listCover: asString(data.listCover) || undefined,
        draft: data.draft === true,
        body,
      },
    ]
  })
}

/** Newest first, drafts only when asked for, and one entry per slug (the first in that order). */
export const orderSources = (sources: readonly Source[], includeDrafts: boolean) => {
  const seen = new Set<string>()
  return sources
    .filter((source) => includeDrafts || !source.draft)
    .sort(
      (a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug),
    )
    .filter((source) => {
      if (seen.has(source.slug)) {
        console.error(
          `[journal] Skipping ${source.file}: slug "${source.slug}" is already taken.`,
        )
        return false
      }
      seen.add(source.slug)
      return true
    })
}

/** The posts a production build publishes, in journal order. */
export const publishedSources = (root: string) =>
  orderSources(readSources(path.join(root, POSTS_DIR)), false)
