import { Link } from 'react-router-dom'

import { PROFILE_FACTS } from '@/shared/profile'
import { HOME_PATH } from '@landing/constants/routes'
import { COMMON } from '@landing/content/common'
import { HEADER } from '@landing/content/home'

type WordmarkProps = {
  /** The BEM block styling it: `<block>__mark`, `__name` and `__motto`. */
  block: 'site-header' | 'site-footer'
  id?: string
}

/** The name and motto, linking home. */
export const Wordmark = ({ block, id }: WordmarkProps) => (
  <Link
    id={id}
    to={HOME_PATH}
    className={`${block}__mark`}
    aria-label={COMMON.homeLink}>
    <span className={`${block}__name`}>{PROFILE_FACTS.name}</span>
    <span className={`${block}__motto`}>{HEADER.motto}</span>
  </Link>
)
