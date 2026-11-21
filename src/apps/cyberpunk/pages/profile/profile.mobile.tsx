import './profile.sass'
import './profile.mobile.sass'

import { MobileHeader } from '@cyberpunk/components'
import { PROFILE } from '@cyberpunk/content/profile'
import {
  Plate,
  Sheet,
  SheetScene,
  SheetStack,
  SheetStackProvider,
} from '@cyberpunk/lib/sheet-stack'

import {
  ProfileEducation,
  ProfileRole,
  ProfileSummary,
} from './profile-sections'
import { PROFILE_ORDER, PROFILE_SHEETS } from './profile-sheets'

export const ProfileMobile = () => (
  <SheetScene
    kind="art"
    className="profile profile-m">
    <SheetStackProvider initialOrder={PROFILE_ORDER}>
      <Plate
        src="/assets/art/city-plate-street.webp"
        depth={3}
        tone="dim"
      />
      <MobileHeader
        lines={['Profile']}
        kicker={PROFILE.handle}
      />
      <SheetStack label="Profile sheets">
        <Sheet {...PROFILE_SHEETS.summary}>
          <ProfileSummary decorated={false} />
        </Sheet>
        <Sheet {...PROFILE_SHEETS.role}>
          <ProfileRole decorated={false} />
        </Sheet>
        <Sheet {...PROFILE_SHEETS.education}>
          <ProfileEducation decorated={false} />
        </Sheet>
      </SheetStack>
    </SheetStackProvider>
  </SheetScene>
)
