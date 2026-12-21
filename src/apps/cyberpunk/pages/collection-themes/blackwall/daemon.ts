import { RAM_SLOTS } from '@cyberpunk/constants/collections'
import { type CollectionItem, DAEMON_STATES } from '@cyberpunk/content/collections'

/** The daemon state for an item's status, or the status itself when it has none. */
export const daemonState = (status: string) =>
  DAEMON_STATES[status.toLowerCase()] ?? status

/** A daemon costs one RAM slot per technology in its stack. */
export const ramCost = (item: CollectionItem) =>
  Math.min(RAM_SLOTS, Math.max(1, item.stack.length))
