import { LOCALE, TIME_ZONE } from '../constants/locale'

type DateParts = Omit<Intl.DateTimeFormatOptions, 'timeZone'>

/** A formatter for post dates in the site locale; each app picks its own parts. */
export const dateFormatter = (parts: DateParts) => {
  const format = new Intl.DateTimeFormat(LOCALE, { ...parts, timeZone: TIME_ZONE })
  return (date: string) => format.format(new Date(date))
}
