/** A pathname without trailing slashes, so `/contact/` and `/contact` match; `/` stays `/`. */
export const normalizePath = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
