import { messageStore } from './message-store'
import type { SharedMessages } from './messages/en'

/** Text both apps show: the profile, the track record and tag labels. */
export const sharedMessages = messageStore<SharedMessages>({
  en: () => import('./messages/en'),
  uk: () => import('./messages/uk'),
  pl: () => import('./messages/pl'),
})

/** A tag's name in the active language. URLs and data keep the English tag. */
export const tagLabel = (tag: string) => sharedMessages.get().tags[tag] ?? tag
