import { prefetchPost } from '@cyberpunk/services'

/** Handlers that fetch an entry on hover or focus, so it is ready by the click. */
export const prefetchOnIntent = (slug: string) => {
  const prefetch = () => prefetchPost(slug)
  return { onPointerEnter: prefetch, onFocus: prefetch }
}
