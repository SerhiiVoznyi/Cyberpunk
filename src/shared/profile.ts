import { sharedMessages } from './i18n/shared-messages'
import { buildProfileFacts, yearsSince } from './profile-facts'

export { SINCE, yearsSince } from './profile-facts'

/** "N+ years" since `year`, in the active language. */
export const yearsLabel = (year: number) => sharedMessages.get().years(yearsSince(year))

/**
 * Profile facts every app shares, in the active language (text in `i18n/messages/`). App-specific
 * flavour stays in the app's own content.
 */
export const PROFILE_FACTS = buildProfileFacts(sharedMessages.get())
