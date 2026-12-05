/** Landing blog phrasing; the posts themselves come from `@/shared/posts`. */
export const BLOG = {
  title: 'Blog',
  intro:
    'Notes on solution architecture, cloud platforms on AWS and Azure, AI-assisted engineering and engineering leadership.',
  description:
    'Articles by Serhii Voznyi on solution architecture, cloud platforms, AI-assisted engineering and engineering leadership.',
  pageSize: 12,
  /** Tag chips shown above the list; the selected tag is always added if it is not among them. */
  tagChips: 12,
  latest: { title: 'Latest writing', count: 3, all: 'All posts' },
  edition: 'Read in the Cyberpunk edition',
} as const
