const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatPostDate = (date: string) =>
  DATE_FORMAT.format(new Date(date)).toUpperCase()

const COUNT_FORMAT = new Intl.NumberFormat('en-GB')
const COMPACT_FORMAT = new Intl.NumberFormat('en-GB', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const formatCount = (value: number) => COUNT_FORMAT.format(value)

/** Short counts for tight HUD readouts: 999, 1.2K, 100K. */
export const formatCompactCount = (value: number) =>
  value < 1000 ? String(value) : COMPACT_FORMAT.format(value)
