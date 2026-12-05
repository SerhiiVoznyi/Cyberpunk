const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** `4 May 2026`: the landing reads dates as plain text, not HUD labels. */
export const formatDate = (date: string) => DATE_FORMAT.format(new Date(date))

export const formatReadingTime = (minutes: number) => `${minutes} min read`
