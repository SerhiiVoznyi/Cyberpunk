import { Link } from 'react-router-dom'

import { MAP_PATH } from '@cyberpunk/constants/routes'
import { CHROME } from '@cyberpunk/content/chrome'
import { PROFILE } from '@cyberpunk/content/profile'

import { DisplayTitle } from '../display-title/display-title'

type WordmarkProps = {
  className: string
  size: 'xl' | 'md'
}

/** The name in display lettering, linking back to the Map. */
export const Wordmark = ({ className, size }: WordmarkProps) => (
  <Link
    to={MAP_PATH}
    className={className}
    aria-label={CHROME.wordmark}>
    <DisplayTitle
      lines={[PROFILE.name]}
      level="none"
      size={size}
      tone="yellow"
    />
  </Link>
)
