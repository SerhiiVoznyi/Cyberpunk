import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin } from 'vite'

import { BLOG_PATH, CYBERPUNK_BASE } from '../src/shared/constants/routes'
import { SITE_URL } from '../src/shared/constants/site'
import { DEFAULT_LOCALE, type Locale, LOCALES, localizedPath } from '../src/shared/i18n/locale'
import en from '../src/shared/i18n/messages/en'
import { buildProfileFacts } from '../src/shared/profile-facts'
import { publishedSources, type Source } from './journal/index'

// The guides for language models stay in English, whatever languages the site has.
const PROFILE_FACTS = buildProfileFacts(en)

const SERVICES = [
  {
    title: 'AI adoption strategy and roadmap',
    body: 'Find where AI pays off in delivery and operations, name the risks, and turn it into a sequenced roadmap teams can execute.',
  },
  {
    title: 'AI-ready architecture and modernization',
    body: 'Cloud platforms on AWS and Azure that AI workloads can rely on, and modernization of the legacy systems standing in the way.',
  },
  {
    title: 'AI-assisted engineering enablement',
    body: 'Claude, Cursor and GitHub Copilot made part of how teams build software, with shared conventions and human review.',
  },
] as const

const absolute = (pathname: string) => `${SITE_URL}${pathname}`

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

/** Root-relative links and images in a post body, made absolute so the markdown stands alone. */
const absoluteLinks = (markdown: string) => markdown.replace(/\]\(\//g, `](${SITE_URL}/`)

type SitemapPage = {
  path: string
  /** Languages the page's own text exists in; a missing translation is not a page of its own. */
  locales: readonly Locale[]
  lastmod?: string
  priority: string
}

const alternate = (hreflang: string, href: string) =>
  `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>`

const sitemap = (root: string, posts: readonly Source[]) => {
  const newest = posts[0]?.date
  const translated = new Map(
    LOCALES.map((locale) => [
      locale,
      new Set(
        publishedSources(root, locale)
          .filter((post) => post.locale === locale)
          .map((post) => post.slug),
      ),
    ]),
  )
  const pages: SitemapPage[] = [
    { path: '/', locales: LOCALES, lastmod: newest, priority: '1.0' },
    { path: BLOG_PATH, locales: LOCALES, lastmod: newest, priority: '0.8' },
    ...posts.map((post) => ({
      path: `${BLOG_PATH}/${post.slug}`,
      locales: LOCALES.filter((locale) => translated.get(locale)?.has(post.slug)),
      lastmod: post.date,
      priority: '0.7',
    })),
    { path: CYBERPUNK_BASE, locales: LOCALES, priority: '0.3' },
  ]
  // Every language version lists all of them, itself included, as search engines expect.
  const entries = pages.flatMap(({ path: page, locales, lastmod, priority }) => {
    const url = (locale: Locale) => absolute(localizedPath(locale, page))
    const alternates =
      locales.length > 1
        ? [
            ...locales.map((locale) => alternate(locale, url(locale))),
            alternate('x-default', url(DEFAULT_LOCALE)),
          ]
        : []
    return locales.map((locale) =>
      [
        '  <url>',
        `    <loc>${escapeXml(url(locale))}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        `    <priority>${priority}</priority>`,
        ...alternates,
        '  </url>',
      ].join('\n'),
    )
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}

const header = () => {
  const { name, role, location, experience, summary, availability, handles, links } =
    PROFILE_FACTS
  return [
    `# ${name} — ${role}`,
    '',
    `> ${summary}`,
    '',
    `${name} (${role}) is based in ${location}, with ${experience} of experience in fintech and banking. This is his personal site: a landing page for prospective clients at ${absolute('/')} and a blog at ${absolute(BLOG_PATH)}.`,
    '',
    'The site is a single-page app that renders with JavaScript. Without it, use the markdown copies linked below: every post is available at `/blog/<slug>.md`, and all of them together at /llms-full.txt.',
    '',
    '## Services',
    '',
    ...SERVICES.map((service) => `- ${service.title}: ${service.body}`),
    '',
    '## Availability',
    '',
    `${availability.status}. In his words: "${availability.statement} ${availability.invitation}"`,
    '',
    '## Contact',
    '',
    `- Email: ${handles.email}`,
    `- [LinkedIn](${links.linkedIn})`,
    `- [GitHub](${links.gitHub})`,
    `- [Telegram](${links.telegram})`,
    '',
  ]
}

const llms = (posts: readonly Source[]) =>
  [
    ...header(),
    '## Blog',
    '',
    ...posts.map(
      (post) =>
        `- [${post.title}](${absolute(`${BLOG_PATH}/${post.slug}.md`)})${post.summary ? `: ${post.summary}` : ''}`,
    ),
    '',
    '## Optional',
    '',
    `- [Cyberpunk edition](${absolute(CYBERPUNK_BASE)}): an interactive, Cyberpunk 2077 comic-style artbook version of the same profile and posts. It is a visual experience; the landing page and blog above carry the same facts in plain form.`,
    '',
  ].join('\n')

const postMarkdown = (post: Source) =>
  [
    `# ${post.title}`,
    '',
    `- Author: ${PROFILE_FACTS.name}`,
    `- Published: ${post.date}`,
    ...(post.tags.length ? [`- Tags: ${post.tags.join(', ')}`] : []),
    `- Canonical: ${absolute(`${BLOG_PATH}/${post.slug}`)}`,
    '',
    ...(post.summary ? [`> ${post.summary}`, ''] : []),
    absoluteLinks(post.body.trim()),
    '',
  ].join('\n')

const llmsFull = (posts: readonly Source[]) =>
  [
    ...header(),
    '## Blog posts',
    '',
    ...posts.flatMap((post) => ['---', '', postMarkdown(post)]),
  ].join('\n')

const files = (root: string) => {
  const posts = publishedSources(root)
  return new Map<string, string>([
    ['sitemap.xml', sitemap(root, posts)],
    ['llms.txt', llms(posts)],
    ['llms-full.txt', llmsFull(posts)],
    ...posts.map((post): [string, string] => [
      `blog/${post.slug}.md`,
      postMarkdown(post),
    ]),
  ])
}

const CONTENT_TYPES: Record<string, string> = {
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
}

/**
 * Emits the files that tell crawlers and language models about the site: `sitemap.xml`,
 * `llms.txt`, `llms-full.txt` and a markdown copy of every published post at `/blog/<slug>.md`.
 */
export const siteIndex = (): Plugin => {
  let root = process.cwd()

  return {
    name: 'site-index',

    configResolved(config) {
      root = config.root
    },

    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = decodeURIComponent(request.url?.split('?')[0] ?? '').slice(1)
        const body = /^(sitemap\.xml|llms(-full)?\.txt|blog\/[^/]+\.md)$/.test(url)
          ? files(root).get(url)
          : undefined
        if (body === undefined) return next()
        response.setHeader('Content-Type', CONTENT_TYPES[path.extname(url)])
        response.setHeader('Cache-Control', 'no-cache')
        response.end(body)
      })
    },

    async writeBundle(options) {
      const outDir = options.dir ?? path.join(root, 'dist')
      await Promise.all(
        [...files(root)].map(async ([name, body]) => {
          const file = path.join(outDir, name)
          await mkdir(path.dirname(file), { recursive: true })
          await writeFile(file, body)
        }),
      )
    },
  }
}
