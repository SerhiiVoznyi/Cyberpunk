import { messageStore } from '@/shared/i18n/message-store'

import type { LandingMessages } from './en'

/** The landing app's text; the platform loads one language before the app. */
export const landingMessages = messageStore<LandingMessages>({
  en: () => import('./en'),
  uk: () => import('./uk'),
  pl: () => import('./pl'),
})
