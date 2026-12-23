import type { ReactElement } from 'react'

import type { AppId, ResolvedApp } from './platform/resolve-app'
import { CYBERPUNK_BASE } from './shared/constants/routes'
import { type Locale, localePrefix, localizedPath } from './shared/i18n/locale'
import { sharedMessages } from './shared/i18n/shared-messages'
import { loadJournal } from './shared/posts'

// Each app loads on its own so its global styles never reach the other. Its text loads first: content
// modules read the language while they evaluate.
const LOADERS: Record<AppId, (locale: Locale) => Promise<ReactElement>> = {
  landing: async (locale) => {
    const { landingMessages } = await import('./apps/landing/i18n/messages')
    await landingMessages.load(locale)
    const { LandingApp } = await import('./apps/landing/app')
    return <LandingApp basename={localePrefix(locale)} />
  },
  cyberpunk: async (locale) => {
    const { artbookMessages } = await import('./apps/cyberpunk/i18n/messages')
    await artbookMessages.load(locale)
    const { CyberpunkApp } = await import('./apps/cyberpunk/app')
    return <CyberpunkApp basename={localizedPath(locale, CYBERPUNK_BASE)} />
  },
}

/** Loads a language and then an app, in that order. */
export const loadApp = async ({ app, locale }: ResolvedApp) => {
  await Promise.all([sharedMessages.load(locale), loadJournal(locale)])
  return LOADERS[app](locale)
}
