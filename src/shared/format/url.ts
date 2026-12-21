/** An absolute web link, opened in a new tab; mailto and root-relative links are not. */
export const isExternalUrl = (href: string) => /^https?:\/\//.test(href)
