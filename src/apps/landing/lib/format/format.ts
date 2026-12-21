import { dateFormatter } from '@/shared/format/date'

/** `4 May 2026`: the landing reads dates as plain text, not HUD labels. */
export const formatDate = dateFormatter({
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatReadingTime = (minutes: number) => `${minutes} min read`

/** `01`, `02`: step numbers on the home cards. */
export const stepNumber = (index: number) => String(index + 1).padStart(2, '0')
