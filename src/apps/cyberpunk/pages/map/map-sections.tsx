import type { ReactNode } from 'react'

import { CyanPill, Sticker } from '@cyberpunk/components'
import type { SpreadMeta } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { useDecorated } from '@cyberpunk/lib/reader'

type ChapterBriefingProps = {
  chapter: SpreadMeta
  /** The chapter's own briefing body, from `BRIEFINGS`. */
  children: ReactNode
}

export const ChapterBriefing = ({ chapter, children }: ChapterBriefingProps) => {
  const sticker = useDecorated() ? chapter.perk?.sticker : undefined

  return (
    <div className="map__briefing">
      {sticker && (
        <Sticker
          src={sticker}
          rotate={7}
        />
      )}
      {children}
      <div className="map__briefing-action">
        <CyanPill
          to={chapter.path}
          icon="la-arrow-right"
          tone="yellow">
          {artbookMessages.get().map.enter(chapter.label)}
        </CyanPill>
      </div>
    </div>
  )
}
