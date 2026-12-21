import { PROFILE_FACTS } from '@/shared/profile'

/** Landing blog phrasing; the posts themselves come from `@/shared/posts`. */
export const BLOG = {
  /** The browser tab and the header link; the page's `h1` is `heading`. */
  title: 'Blog',
  kicker: 'Blog',
  heading: 'Field notes on AI, architecture and delivery',
  intro: `Practical lessons from ${PROFILE_FACTS.experience} of building and running production systems: adopting AI in engineering teams, designing resilient platforms on AWS and Azure, and the human side of software delivery.`,
  description:
    'Serhii Voznyi on AI adoption in engineering teams, resilient cloud architecture, incident analysis and the human side of software delivery.',
  /** The row's visual cue; the title link already names the article for assistive tech. */
  read: 'Read article',
  status: (shown: number, total: number) =>
    `Showing ${shown} of ${total} ${total === 1 ? 'article' : 'articles'}`,
  loadMore: 'Load more articles',
  empty: 'No articles yet.',
  emptyTag: 'No articles carry this tag yet.',
  showAll: 'Show all articles',
  error: 'The articles could not be loaded. Check your connection and try again.',
  retry: 'Try again',
  latest: { title: 'Latest writing', all: 'All posts' },
  edition: 'Read in the Cyberpunk edition',
  filter: {
    label: 'Filter by tag',
    all: 'All',
    count: (count: number) => (count === 1 ? 'post' : 'posts'),
  },
} as const

/** The post page's phrasing. */
export const POST = {
  back: BLOG.latest.all,
  pagerLabel: 'More posts',
  newer: 'Newer post',
  older: 'Older post',
  related: 'Related posts',
  loading: 'Loading post',
  error: 'This post could not be loaded. Check your connection and try again.',
  retry: BLOG.retry,
  missing: {
    title: 'Post not found',
    text: 'There is no post at this address. It may have moved, or the link was mistyped.',
  },
} as const

/** The not-found page, also shown in place of a post that does not exist. */
export const NOT_FOUND = {
  code: '404',
  title: 'Page not found',
  text: 'The page you are looking for does not exist or has moved.',
  home: 'Back to the home page',
  blog: 'Read the blog',
} as const
