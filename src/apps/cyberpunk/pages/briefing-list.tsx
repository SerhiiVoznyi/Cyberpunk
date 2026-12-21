import type { ReactNode } from 'react'

import { BRIEFING_ITEMS } from '@cyberpunk/constants/ui'
import { formatPostDate } from '@cyberpunk/services'

type BriefingItem = { key: string; date: string; link: ReactNode }

/** A chapter briefing's lead line and its newest few items, each dated. */
export const BriefingList = ({
  lead,
  items,
}: {
  lead: string
  items: readonly BriefingItem[]
}) => (
  <>
    <p className="sheet-text">{lead}</p>
    <ul className="map__briefing-posts">
      {items.slice(0, BRIEFING_ITEMS).map((item) => (
        <li key={item.key}>
          <time dateTime={item.date}>{formatPostDate(item.date)}</time>
          {item.link}
        </li>
      ))}
    </ul>
  </>
)
