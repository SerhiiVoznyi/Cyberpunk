import { createTheme } from '@mantine/core'

export const MANTINE_THEME = createTheme({
  // The theme and the visitor's display settings choose the fonts (styles/variables.sass).
  fontFamily: 'var(--landing-font-body)',
  headings: { fontFamily: 'var(--landing-font-heading)' },
  primaryColor: 'cyan',
  defaultRadius: 'md',
})

export const MENU_DRAWER = {
  size: 'min(20rem, 85vw)',
  overlay: { backgroundOpacity: 0.4, blur: 2 },
} as const

export const APPEARANCE_MODAL = {
  size: 'lg',
  overlay: { backgroundOpacity: 0.4 },
} as const

/** Posts per "Load more" step on `/blog`. */
export const BLOG_PAGE_SIZE = 12

/** Tag chips shown above the list; the selected tag is always added if it is not among them. */
export const BLOG_TAG_CHIPS = 12

/** Placeholder rows while the first page of posts loads. */
export const BLOG_SKELETON_ROWS = 3

/** Posts in the home "Latest writing" section. */
export const LATEST_POSTS = 3
