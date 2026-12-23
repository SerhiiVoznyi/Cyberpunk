import './journal.sass'
import './journal.mobile.sass'

import { DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { PLATES } from '@cyberpunk/constants/assets'
import { DEPTH } from '@cyberpunk/constants/depth'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'
import { formatCount, getJournalManifest } from '@cyberpunk/services'

import { ArchiveTree } from './archive-tree'
import { FrequencyTuner } from './frequency-tuner'
import { IndexSheet } from './index-sheet'
import { journalIndexTitle, useJournalQuery } from './journal-query'
import { JOURNAL_SHEETS } from './journal-sheets'

const TEXT = artbookMessages.get().journal

const backdrop = (
  <Plate
    src={PLATES.night}
    depth={DEPTH.backdrop}
    tone="dim"
  />
)

export const JournalPage = () => {
  const { total } = getJournalManifest()
  const { query, update } = useJournalQuery()

  return (
    <Spread
      kind="paper"
      block="journal"
      sheets={{
        label: TEXT.sheetsLabel,
        items: [
          {
            meta: { ...JOURNAL_SHEETS.index, title: journalIndexTitle(query) },
            body: (
              <IndexSheet
                query={query}
                update={update}
              />
            ),
            aside: <>{TEXT.plates(formatCount(total), total)}</>,
          },
          {
            meta: JOURNAL_SHEETS.frequencies,
            body: (
              <FrequencyTuner
                active={query.tag}
                onSelect={(tag) => update({ tag, page: 1 })}
              />
            ),
          },
          { meta: JOURNAL_SHEETS.archive, body: <ArchiveTree /> },
        ],
      }}
      desktop={{
        layers: backdrop,
        title: (
          <Layer
            depth={DEPTH.title}
            className="journal__title">
            <DisplayTitle
              lines={[TEXT.title]}
              size="lg"
              spreadHeading
            />
            <p className="spread-kicker">
              {TEXT.filed(formatCount(total))} // {TEXT.kickerTopics}
            </p>
          </Layer>
        ),
        stack: { className: 'journal__stack' },
      }}
      phone={{
        layers: backdrop,
        title: (
          <MobileHeader
            lines={[TEXT.title]}
            kicker={TEXT.filed(formatCount(total))}
          />
        ),
      }}
    />
  )
}
