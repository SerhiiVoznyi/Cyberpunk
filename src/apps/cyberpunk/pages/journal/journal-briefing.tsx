import { EntryLink } from '@cyberpunk/components'
import { entryPath } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatCount, getJournalManifest } from '@cyberpunk/services'

import { BriefingList } from '../briefing-list'

export const JournalBriefing = () => {
  const journal = getJournalManifest()

  return (
    <BriefingList
      lead={artbookMessages.get().journal.latest(formatCount(journal.total), journal.total)}
      items={journal.latest.map((post) => ({
        key: post.slug,
        date: post.date,
        link: (
          <EntryLink
            to={entryPath(post.slug)}
            slug={post.slug}>
            {post.title}
          </EntryLink>
        ),
      }))}
    />
  )
}
