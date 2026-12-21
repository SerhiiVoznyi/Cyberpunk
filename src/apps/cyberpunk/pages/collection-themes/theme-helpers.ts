import type { CollectionItem } from '@cyberpunk/content/collections'
import { formatSpreadPosition, type SpreadMeta, SPREADS } from '@cyberpunk/content/spreads'

/** `video-downloader` becomes `VIDEO_DOWNLOADER.dmn`, unless the item sets its own codename. */
export const codenameOf = (item: CollectionItem, extension: string) =>
  item.codename ?? `${item.slug.toUpperCase().replace(/-/g, '_')}.${extension}`

/** `07 of 07`: the item's chapter among all chapters. */
export const spreadPosition = (spread: SpreadMeta) =>
  formatSpreadPosition(SPREADS.indexOf(spread))
