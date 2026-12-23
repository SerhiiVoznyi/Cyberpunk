import { CorpName, NdaNote, TagChips } from '@cyberpunk/components'
import { EMPLOYERS, IMPACT_HEADLINE } from '@cyberpunk/content/career'
import { PROFILE } from '@cyberpunk/content/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'

export const ExperienceBriefing = () => {
  const current = EMPLOYERS.at(0)

  return (
    <>
      <p className="map__briefing-role">
        {PROFILE.role}
        {current && (
          <>
            {' '}
            {artbookMessages.get().map.at} <CorpName corp={current.corp} />
          </>
        )}
      </p>
      <p className="sheet-text">{IMPACT_HEADLINE}</p>
      <TagChips items={PROFILE.stack} />
      <NdaNote />
    </>
  )
}
