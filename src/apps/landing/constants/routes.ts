import { BLOG_PATH } from '@/shared/constants/routes'

export const HOME_PATH = '/'

/** Route patterns the landing router mounts. */
export const ROUTES = {
  home: HOME_PATH,
  blog: BLOG_PATH,
  post: `${BLOG_PATH}/:slug`,
  /** The artbook's old Read mode; it redirects to the post. */
  readMode: `${BLOG_PATH}/:slug/read`,
  notFound: '*',
} as const

/** The blog filtered to one tag, by its file-safe key. */
export const blogTagPath = (key: string) => `${BLOG_PATH}?tag=${encodeURIComponent(key)}`

/** Section anchors on the home page, shared by the header and in-page links. */
export const SECTIONS = {
  hero: 'hero',
  trackRecord: 'track-record',
  work: 'work',
  services: 'services',
  approach: 'approach',
  writing: 'writing',
  contact: 'contact',
} as const

export type SectionId = (typeof SECTIONS)[keyof typeof SECTIONS]

/** A link to a home section, from any page. */
export const sectionLink = (id: SectionId) => ({ pathname: HOME_PATH, hash: `#${id}` })

/** The id of a section's heading, for `aria-labelledby`. */
export const sectionTitleId = (id: string) => `${id}-title`
