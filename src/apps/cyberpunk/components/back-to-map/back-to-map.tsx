import { cx } from '@/shared/dom/style'
import { MAP_PATH } from '@cyberpunk/constants/routes'
import { CHROME } from '@cyberpunk/content/chrome'

import { CyanPill } from '../cyan-pill/cyan-pill'

export const BackToMap = ({ className }: { className?: string }) => (
  <CyanPill
    to={MAP_PATH}
    icon="la-map-marked-alt"
    className={cx('back-to-map', className)}>
    {CHROME.backToMap}
  </CyanPill>
)
