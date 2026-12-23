import { Suspense, use, useDeferredValue, useState } from 'react'

import { EntryLink } from '@cyberpunk/components'
import { JOURNAL } from '@cyberpunk/constants/ui'
import { entryPath } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import {
  fetchRange,
  formatCount,
  formatMonthName,
  formatPostDate,
  getJournalManifest,
  type MonthEntry,
} from '@cyberpunk/services'

import { JournalErrorBoundary } from './journal-error-boundary'

const TEXT = artbookMessages.get().journal

const MonthLog = ({ month, count }: MonthEntry) => {
  const [requested, setRequested] = useState<number>(JOURNAL.monthStep)
  const shown = useDeferredValue(Math.min(requested, count))
  const posts = use(fetchRange({ kind: 'month', month }, 0, shown))

  return (
    <>
      <ol className="journal__log">
        {posts.map((post) => (
          <li key={post.slug}>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <EntryLink
              to={entryPath(post.slug)}
              slug={post.slug}>
              {post.title}
            </EntryLink>
          </li>
        ))}
      </ol>
      {shown < count && (
        <button
          type="button"
          className="journal__clear"
          onClick={() => setRequested((value) => value + JOURNAL.monthStep)}>
          {TEXT.more(formatCount(Math.min(JOURNAL.monthStep, count - shown)))}
        </button>
      )}
    </>
  )
}

/** The journal by year and month; a month opens its own log of entries. */
export const ArchiveTree = () => {
  const { months } = getJournalManifest()
  const [open, setOpen] = useState<string | null>(null)
  const years = [...new Set(months.map(({ month }) => month.slice(0, 4)))]

  if (months.length === 0) return <p className="sheet-text">{TEXT.nothingFiled}</p>

  return (
    <div className="journal__archive">
      {years.map((year, index) => {
        const inYear = months.filter(({ month }) => month.startsWith(year))
        const count = inYear.reduce((sum, entry) => sum + entry.count, 0)
        return (
          <details
            key={year}
            className="journal__year"
            open={index === 0}>
            <summary>
              {year} <span>{formatCount(count)}</span>
            </summary>
            <ul className="journal__months">
              {inYear.map(({ month, count: monthCount }) => (
                <li key={month}>
                  <button
                    type="button"
                    aria-expanded={open === month}
                    onClick={() =>
                      setOpen((current) => (current === month ? null : month))
                    }>
                    {formatMonthName(month)} <span>{formatCount(monthCount)}</span>
                  </button>
                  {open === month && (
                    <JournalErrorBoundary resetKey={month}>
                      <Suspense fallback={<p className="sheet-text">{TEXT.loadingMonth(month)}</p>}>
                        <MonthLog
                          month={month}
                          count={monthCount}
                        />
                      </Suspense>
                    </JournalErrorBoundary>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )
      })}
    </div>
  )
}
