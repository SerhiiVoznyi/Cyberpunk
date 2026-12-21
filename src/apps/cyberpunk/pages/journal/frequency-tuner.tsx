import { Suspense, use, useDeferredValue, useState } from 'react'

import { TagChip } from '@cyberpunk/components'
import { JOURNAL } from '@cyberpunk/constants/ui'
import { useSheetStack } from '@cyberpunk/lib/sheet-stack'
import { fetchTagIndex, formatCount, getJournalManifest } from '@cyberpunk/services'

const TagMatches = ({
  needle,
  active,
  onSelect,
}: {
  needle: string
  active: string | null
  onSelect: (tag: string) => void
}) => {
  const matches = use(fetchTagIndex())
    .filter((entry) => entry.tag.includes(needle))
    .slice(0, JOURNAL.tagsShown)

  if (matches.length === 0) return <p className="sheet-text">No frequency matches.</p>

  return (
    <ul className="chip-row">
      {matches.map((entry) => (
        <li key={entry.key}>
          <TagChip
            tag={entry.tag}
            count={entry.count}
            active={active === entry.tag}
            onToggle={onSelect}
          />
        </li>
      ))}
    </ul>
  )
}

// Selecting a frequency is a layout rule: the filtered index is promoted back to the front.
export const FrequencyTuner = ({
  active,
  onSelect,
}: {
  active: string | null
  onSelect: (tag: string | null) => void
}) => {
  const { promote } = useSheetStack()
  const manifest = getJournalManifest()
  const [needle, setNeedle] = useState('')
  const search = useDeferredValue(needle.trim().toLowerCase())

  const select = (tag: string | null) => {
    onSelect(active === tag ? null : tag)
    promote('index', { focus: true })
  }

  return (
    <>
      <p className="sheet-text">
        Tune the index to a single frequency. {formatCount(manifest.tagTotal)} on file.
      </p>
      <label className="journal__tag-search">
        <span>Find a frequency</span>
        <input
          type="search"
          value={needle}
          placeholder="e.g. aws"
          onChange={(event) => setNeedle(event.target.value)}
        />
      </label>
      {search ? (
        <Suspense fallback={<p className="sheet-text">Scanning frequencies…</p>}>
          <TagMatches
            needle={search}
            active={active}
            onSelect={select}
          />
        </Suspense>
      ) : (
        <ul className="chip-row">
          <li>
            <button
              type="button"
              className="journal__all"
              aria-pressed={active === null}
              onClick={() => select(null)}>
              All {formatCount(manifest.total)}
            </button>
          </li>
          {manifest.tags.slice(0, JOURNAL.tagsShown).map((entry) => (
            <li key={entry.key}>
              <TagChip
                tag={entry.tag}
                count={entry.count}
                active={active === entry.tag}
                onToggle={select}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
