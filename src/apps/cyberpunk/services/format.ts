import { LOCALE } from '@/shared/constants/locale'
import { dateFormatter } from '@/shared/format/date'

const postDate = dateFormatter({ day: '2-digit', month: 'short', year: 'numeric' })

export const formatPostDate = (date: string) => postDate(date).toUpperCase()

const monthName = dateFormatter({ month: 'long' })

/** `March`, for a `YYYY-MM` month of the archive log. */
export const formatMonthName = (month: string) => monthName(`${month}-01T00:00:00Z`)

const COUNT_FORMAT = new Intl.NumberFormat(LOCALE)
const COMPACT_FORMAT = new Intl.NumberFormat(LOCALE, {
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
export const formatReadingTime = (minutes: number) => `${minutes} min read`
