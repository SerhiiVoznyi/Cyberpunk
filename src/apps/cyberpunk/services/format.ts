import { dateFormatter } from '@/shared/format/date'
import { intlLocale } from '@/shared/i18n/active-locale'
import { artbookMessages } from '@cyberpunk/i18n/messages'

const postDate = dateFormatter({ day: '2-digit', month: 'short', year: 'numeric' })

/** Ukrainian dates end in "р." (year), which only costs room on a HUD readout. */
const YEAR_SUFFIX = /\s*р\.$/

export const formatPostDate = (date: string) =>
  postDate(date).replace(YEAR_SUFFIX, '').toUpperCase()

const monthName = dateFormatter({ month: 'long' })

/** `March`, for a `YYYY-MM` month of the archive log. */
export const formatMonthName = (month: string) => monthName(`${month}-01T00:00:00Z`)

const COUNT_FORMAT = new Intl.NumberFormat(intlLocale())
const COMPACT_FORMAT = new Intl.NumberFormat(intlLocale(), {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const formatCount = (value: number) => COUNT_FORMAT.format(value)

/** Short counts for tight HUD readouts: 999, 1.2K, 100K. */
export const formatCompactCount = (value: number) =>
  value < 1000 ? String(value) : COMPACT_FORMAT.format(value)

/** `07`: sheet indexes, track numbers, plate numbers. */
export const pad2 = (value: number) => String(value).padStart(2, '0')

/** `N min read`. */
export const formatReadingTime = (minutes: number) =>
  artbookMessages.get().article.readingTime(minutes)
