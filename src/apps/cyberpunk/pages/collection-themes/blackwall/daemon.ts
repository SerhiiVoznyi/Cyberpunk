import { RAM_SLOTS } from '@cyberpunk/constants/collections'
import {
  type CollectionItem,
  type ItemStatus,
  statusLabel,
} from '@cyberpunk/content/collections'
import { artbookMessages } from '@cyberpunk/i18n/messages'

const STATES: Partial<Record<ItemStatus, string>> =
  artbookMessages.get().collections.blackwall.states

/** The daemon state for an item's status, or the status itself when it has none. */
export const daemonState = (status: ItemStatus) => STATES[status] ?? statusLabel(status)

/** A daemon costs one RAM slot per technology in its stack. */
export const ramCost = (item: CollectionItem) =>
  Math.min(RAM_SLOTS, Math.max(1, item.stack.length))
