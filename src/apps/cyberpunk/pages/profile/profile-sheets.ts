import { PROFILE } from '@cyberpunk/content/profile'
import { defineSheets } from '@cyberpunk/lib/sheet-stack'

export const PROFILE_SHEETS = defineSheets({
  summary: {
    title: 'Summary',
    teaser: PROFILE.role,
    edge: 'torn',
  },
  role: {
    title: 'Role',
    teaser: `${PROFILE.title} · ${PROFILE.location}`,
    treatment: 'ink',
  },
  education: {
    title: 'Education',
    teaser: `${PROFILE.education.degree} · languages · credentials`,
    treatment: 'yellow',
  },
})
