import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

import { DEFAULT_LOCALE, LOCALES } from '../../src/shared/i18n/locale'
import { parseFrontmatter } from '../../src/shared/posts/frontmatter'
import { orderSources, POSTS_DIR, readSources } from './sources'

const FENCED = /^```[^\n]*\n[\s\S]*?^```$/gm

/** What a translation must share with its original: everything but the words. */
const skeleton = (file: string) => {
  const body = parseFrontmatter(readFileSync(file, 'utf8')).body.replace(/\r\n/g, '\n')
  const prose = body.replace(FENCED, '')
  return {
    headings: [...prose.matchAll(/^(#+) /gm)].map((match) => match[1].length),
    code: body.match(FENCED) ?? [],
    images: [...prose.matchAll(/!\[[^\n]*?\]\((\/[^)\s]+)\)/g)].map((match) => match[1]),
    links: [...prose.matchAll(/https?:\/\/[^\s)>]+/g)].map((match) => match[0]),
    listItems: prose.match(/^\s*(?:-|\d+\.) /gm)?.length ?? 0,
  }
}

const slugs = readdirSync(POSTS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

const translations = slugs.flatMap((slug) =>
  readdirSync(path.join(POSTS_DIR, slug))
    .filter((name) => name !== `${DEFAULT_LOCALE}.md`)
    .map((name): [string, string] => [slug, name]),
)

describe('article translations', () => {
  it.each(translations)('%s/%s keeps the structure of the original', (slug, name) => {
    expect(LOCALES.map((locale) => `${locale}.md`)).toContain(name)
    expect(skeleton(path.join(POSTS_DIR, slug, name))).toEqual(
      skeleton(path.join(POSTS_DIR, slug, `${DEFAULT_LOCALE}.md`)),
    )
  })

  it.each(translations)('%s/%s leaves the shared facts to the original', (slug, name) => {
    const { data } = parseFrontmatter(
      readFileSync(path.join(POSTS_DIR, slug, name), 'utf8'),
    )
    expect(Object.keys(data).filter((key) => key !== 'draft')).toEqual([
      'title',
      'summary',
    ])
  })
})

describe('reading sources', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'posts-'))
  const post = (slug: string, name: string, frontmatter: string, body: string) => {
    mkdirSync(path.join(dir, slug), { recursive: true })
    writeFileSync(path.join(dir, slug, name), `---\n${frontmatter}\n---\n\n${body}\n`)
  }
  post('a', 'en.md', 'title: A\ndate: 2026-01-02\ntags: [x]\ncover: /a.webp', 'English A')
  post('a', 'uk.md', 'title: А\nsummary: Коротко', 'Українська А')
  post('b', 'en.md', 'title: B\ndate: 2026-01-01', 'English B')
  post('b', 'uk.md', 'title: Б\ndraft: true', 'Українська Б')
  post('c', 'en.md', 'title: C\ndate: 2026-01-03\ndraft: true', 'English C')
  post('orphan', 'uk.md', 'title: Сирота', 'Без оригіналу')
  const read = (locale: 'en' | 'uk' | 'pl', drafts: boolean) =>
    orderSources(readSources(dir, locale, drafts), drafts).map(
      (source) => `${source.slug}:${source.locale}:${source.title}`,
    )

  it('uses a translation, and falls back to the original for a draft or a missing one', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(read('uk', false)).toEqual(['a:uk:А', 'b:en:B'])
    expect(read('pl', false)).toEqual(['a:en:A', 'b:en:B'])
    expect(read('uk', true)).toEqual(['c:en:C', 'a:uk:А', 'b:uk:Б'])
    expect(error).toHaveBeenCalledWith(expect.stringContaining('orphan'))
    error.mockRestore()
  })

  it('takes dates, tags and covers from the original', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const [source] = readSources(dir, 'uk', false)
    expect(source).toMatchObject({ date: '2026-01-02', tags: ['x'], cover: '/a.webp' })
    error.mockRestore()
  })
})
