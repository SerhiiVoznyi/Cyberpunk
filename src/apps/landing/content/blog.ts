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
  pageSize: 12,
  /** Tag chips shown above the list; the selected tag is always added if it is not among them. */
  tagChips: 12,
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
  latest: { title: 'Latest writing', count: 3, all: 'All posts' },
  edition: 'Read in the Cyberpunk edition',
} as const
