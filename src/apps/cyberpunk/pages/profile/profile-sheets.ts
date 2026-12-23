import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().profilePage.sheets

export const PROFILE_SHEETS = defineSheets({
  summary: {
    title: TEXT.summary,
    teaser: PROFILE.role,
    edge: 'torn',
  },
  role: {
    title: TEXT.role,
    teaser: `${PROFILE.title} · ${PROFILE.location}`,
    treatment: 'ink',
  },
  education: {
    title: TEXT.education,
    teaser: TEXT.educationTeaser(PROFILE.education.degree),
    treatment: 'yellow',
  },
})
