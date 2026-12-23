import { type FormEvent, useState } from 'react'

import { HudButton } from '@cyberpunk/components'
import { CHROME } from '@cyberpunk/content/chrome'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatCount } from '@cyberpunk/services'

const TEXT = artbookMessages.get().journal

type PagerProps = { page: number; pages: number; onPage: (page: number) => void }

/** First, previous, next and last page, plus a jump to any page. */
export const JournalPager = ({ page, pages, onPage }: PagerProps) => {
  const [draft, setDraft] = useState('')

  const jump = (event: FormEvent) => {
    event.preventDefault()
    const target = Math.floor(Number(draft))
    if (target >= 1 && target <= pages) onPage(target)
    setDraft('')
  }

  if (pages <= 1) return null

  return (
    <nav
      className="journal__pager"
      aria-label={TEXT.pages}>
      <HudButton
        icon="la-angle-double-left"
        label={TEXT.firstPage}
        disabled={page <= 1}
        onClick={() => onPage(1)}
      />
      <HudButton
        icon="la-angle-left"
        label={TEXT.previousPage}
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      />
      <p className="journal__pager-readout">
        {TEXT.page} <strong>{formatCount(page)}</strong> {CHROME.of}{' '}
        <strong>{formatCount(pages)}</strong>
      </p>
      <HudButton
        icon="la-angle-right"
        label={TEXT.nextPage}
        disabled={page >= pages}
        onClick={() => onPage(page + 1)}
      />
      <HudButton
        icon="la-angle-double-right"
        label={TEXT.lastPage}
        disabled={page >= pages}
        onClick={() => onPage(pages)}
      />
      <form
        className="journal__jump"
        onSubmit={jump}>
        <label>
          <span>{TEXT.goTo}</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={pages}
            value={draft}
            placeholder={String(page)}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
      </form>
    </nav>
  )
}
