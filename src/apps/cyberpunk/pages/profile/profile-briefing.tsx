import { PROFILE } from '@cyberpunk/content/profile'

import { GlanceStrip } from './glance-strip'

export const ProfileBriefing = () => (
  <>
    <p className="sheet-text">{PROFILE.summary}</p>
    <GlanceStrip />
  </>
)
