import { IMPACT_HEADLINE, PROJECTS } from '@cyberpunk/content/career'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

const TEXT = artbookMessages.get().experiencePage.sheets

export const EXPERIENCE_SHEETS = defineSheets({
  career: {
    title: TEXT.career,
    teaser: `${PROFILE.role} · ${PROFILE.experience}`,
    edge: 'torn',
  },
  projects: {
    title: TEXT.projects,
    teaser: TEXT.projectsTeaser(PROJECTS.length),
  },
  impact: {
    title: TEXT.impact,
    teaser: IMPACT_HEADLINE,
    treatment: 'ink',
  },
  stack: {
    title: TEXT.stack,
    teaser: PROFILE.stack.join(' · '),
    treatment: 'yellow',
    edge: 'notched',
  },
})
