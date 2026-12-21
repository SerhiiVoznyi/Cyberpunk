import { IMPACT_HEADLINE, PROJECTS } from '@cyberpunk/content/career'
import { PROFILE } from '@cyberpunk/content/profile'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

export const EXPERIENCE_SHEETS = defineSheets({
  career: {
    title: 'Career',
    teaser: `${PROFILE.role} · ${PROFILE.experience}`,
    edge: 'torn',
  },
  projects: {
    title: 'Projects',
    teaser: `${PROJECTS.length} client projects · fintech, banking, property`,
  },
  impact: {
    title: 'Impact',
    teaser: IMPACT_HEADLINE,
    treatment: 'ink',
  },
  stack: {
    title: 'Stack',
    teaser: PROFILE.stack.join(' · '),
    treatment: 'yellow',
    edge: 'notched',
  },
})
