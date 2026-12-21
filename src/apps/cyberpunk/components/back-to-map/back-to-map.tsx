import { cx } from '@/shared/dom/style'
import { MAP_PATH } from '@cyberpunk/constants/routes'

import { CyanPill } from '../cyan-pill/cyan-pill'

export const BackToMap = ({ className }: { className?: string }) => (
  <CyanPill
    to={MAP_PATH}
    icon="la-map-marked-alt"
    className={cx('back-to-map', className)}>
    Back to map
  </CyanPill>
)
