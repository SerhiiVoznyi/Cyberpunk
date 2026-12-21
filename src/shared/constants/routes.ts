/** Where the Cyberpunk artbook is mounted; its router strips this prefix from every location. */
export const CYBERPUNK_BASE = '/cyberpunk'

/** The landing page; a plain document link from inside the artbook, outside its basename. */
export const MAIN_SITE_HREF = '/'

/** The blog index. Both apps serve their post list here, each under its own base path. */
export const BLOG_PATH = '/blog'

export const blogPostPath = (slug: string) => `${BLOG_PATH}/${encodeURIComponent(slug)}`
