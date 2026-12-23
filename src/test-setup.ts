import { artbookMessages } from './apps/cyberpunk/i18n/messages'
import { landingMessages } from './apps/landing/i18n/messages'
import { DEFAULT_LOCALE } from './shared/i18n/locale'
import { sharedMessages } from './shared/i18n/shared-messages'
import { loadJournal } from './shared/posts'

// Content modules read the active language while they evaluate; tests read the default one.
await Promise.all([
  sharedMessages.load(DEFAULT_LOCALE),
  landingMessages.load(DEFAULT_LOCALE),
  artbookMessages.load(DEFAULT_LOCALE),
  loadJournal(DEFAULT_LOCALE),
])
