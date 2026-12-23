import { PROFILE_FACTS } from '@/shared/profile'
import { landingMessages } from '@landing/i18n/messages'

const TEXT = landingMessages.get()

/** Landing blog phrasing; the posts themselves come from `@/shared/posts`. */
export const BLOG = {
  ...TEXT.blog,
  intro: TEXT.blog.intro(PROFILE_FACTS.experience),
} as const

/** The post page's phrasing. */
export const POST = {
  ...TEXT.post,
  back: BLOG.latest.all,
  retry: BLOG.retry,
} as const

/** The not-found page, also shown in place of a post that does not exist. */
export const NOT_FOUND = { ...TEXT.notFound, code: '404' } as const
