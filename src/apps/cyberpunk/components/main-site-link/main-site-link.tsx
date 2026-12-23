import { MAIN_SITE_HREF } from '@/shared/constants/routes'
import { localHref } from '@/shared/i18n/active-locale'
import { CHROME } from '@cyberpunk/content/chrome'

import { HudLink } from '../hud-button/hud-button'

/** Leaves the artbook for the landing page: a full page load, outside the artbook's router. */
export const MainSiteLink = () => (
  <HudLink
    href={localHref(MAIN_SITE_HREF)}
    icon="la-sign-out-alt"
    label={CHROME.mainSite}
  />
)
