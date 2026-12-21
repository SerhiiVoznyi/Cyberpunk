import { MAIN_SITE_HREF } from '@/shared/constants/routes'
import { CHROME } from '@cyberpunk/content/chrome'

import { HudLink } from '../hud-button/hud-button'

/** Leaves the artbook for the landing page: a full page load, outside the artbook's router. */
export const MainSiteLink = () => (
  <HudLink
    href={MAIN_SITE_HREF}
    icon="la-sign-out-alt"
    label={CHROME.mainSite}
  />
)
