import { TagChips } from '@cyberpunk/components'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'

export const ContactBriefing = () => (
  <>
    <p className="status-tag">{PROFILE.availability.status}</p>
    <p className="sheet-text">
      {PROFILE.availability.statement} {artbookMessages.get().map.proposal}
    </p>
    <TagChips items={PROFILE.talkAbout} />
  </>
)
