import { Link } from 'react-router-dom'

import { countOf, type Shelf } from '@cyberpunk/content/collections'
import { childPath, spreadById } from '@cyberpunk/content/spreads'

import { BriefingList } from '../briefing-list'

export const CollectionBriefing = ({ shelf }: { shelf: Shelf }) => {
  const spread = spreadById(shelf.spreadId)
  if (!spread) return null
  if (shelf.items.length === 0) return <p className="sheet-text">{shelf.empty}</p>

  return (
    <BriefingList
      lead={`${countOf(shelf)} filed. Latest:`}
      items={shelf.items.map((item) => ({
        key: item.slug,
        date: item.date,
        link: <Link to={childPath(spread, item.slug)}>{item.title}</Link>,
      }))}
    />
  )
}
