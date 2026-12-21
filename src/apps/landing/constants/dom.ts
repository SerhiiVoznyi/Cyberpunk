/** The header's home link; the back-to-top control returns focus here. */
export const SITE_HOME_LINK_ID = 'site-home-link'

export const SITE_MENU_ID = 'site-menu'

export const SERVICES_EXPLORER_ID = 'services-explorer'

export const RELATED_POSTS_TITLE_ID = 'related-title'

/** The block the back-to-top button waits for (the home hero carries `data-back-to-top-anchor`). */
export const BACK_TO_TOP_ANCHOR_SELECTOR = '[data-back-to-top-anchor]'

/** Section headings carry `data-section-heading`; a `#section` link moves focus to it. */
export const SECTION_HEADING_SELECTOR = '[data-section-heading]'

// The single head tags from index.html that pages point at themselves.
export const CANONICAL_SELECTOR = 'link[rel="canonical"]'
export const META_DESCRIPTION_SELECTOR = 'meta[name="description"]'
export const THEME_COLOR_SELECTOR = 'meta[name="theme-color"]'

/** Set on `<html>` for the themes variables.sass styles by attribute (Cyberpunk and Custom). */
export const THEME_ATTRIBUTE = 'data-landing-theme'

/** Each display setting lands on `<html>` as this prefix plus its key. */
export const DISPLAY_ATTRIBUTE_PREFIX = 'data-landing-'

/** The selected service card's one-time sheen keyframes, in home-services.sass. */
export const SERVICE_SHEEN_ANIMATION = 'service-sheen'

/** Custom properties the hero parallax writes for hero-sky.sass. */
export const HERO_PARALLAX_VARS = {
  scroll: '--hero-scroll',
  pointerX: '--hero-pointer-x',
  pointerY: '--hero-pointer-y',
} as const

/** The custom property the featured case study's parallax writes for home-work.sass. */
export const WORK_SCROLL_VAR = '--work-scroll'
