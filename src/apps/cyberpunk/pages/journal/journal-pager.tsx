import { type FormEvent, useState } from 'react'

import { HudButton } from '@cyberpunk/components'
import { formatCount } from '@cyberpunk/services'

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
      aria-label="Index pages">
      <HudButton
        icon="la-angle-double-left"
        label="First page"
        disabled={page <= 1}
        onClick={() => onPage(1)}
      />
      <HudButton
        icon="la-angle-left"
        label="Previous page"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      />
      <p className="journal__pager-readout">
        Page <strong>{formatCount(page)}</strong> of <strong>{formatCount(pages)}</strong>
      </p>
      <HudButton
        icon="la-angle-right"
        label="Next page"
        disabled={page >= pages}
        onClick={() => onPage(page + 1)}
      />
      <HudButton
        icon="la-angle-double-right"
        label="Last page"
        disabled={page >= pages}
        onClick={() => onPage(pages)}
      />
      <form
        className="journal__jump"
        onSubmit={jump}>
        <label>
          <span>Go to</span>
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
