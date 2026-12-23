import { messageStore } from '@/shared/i18n/message-store'

import type { ArtbookMessages } from './en'

/** The artbook's text; the platform loads one language before the app. */
export const artbookMessages = messageStore<ArtbookMessages>({
  en: () => import('./en'),
  uk: () => import('./uk'),
  pl: () => import('./pl'),
})
