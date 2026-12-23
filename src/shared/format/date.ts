import { TIME_ZONE } from '../constants/locale'
import { intlLocale } from '../i18n/active-locale'

type DateParts = Omit<Intl.DateTimeFormatOptions, 'timeZone'>

/** A formatter for post dates in the active language; each app picks its own parts. */
export const dateFormatter = (parts: DateParts) => {
  const format = new Intl.DateTimeFormat(intlLocale(), { ...parts, timeZone: TIME_ZONE })
  return (date: string) => format.format(new Date(date))
}
