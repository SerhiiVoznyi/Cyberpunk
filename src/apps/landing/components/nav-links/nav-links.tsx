import { Link } from 'react-router-dom'

import { sectionLink } from '@landing/constants/routes'
import { NAV } from '@landing/content/home'

type NavLinksProps = {
  linkClassName: string
  activeSection: string | null
  onNavigate?: () => void
}

/** The home section anchors as list items, the current section marked. */
export const NavLinks = ({ linkClassName, activeSection, onNavigate }: NavLinksProps) =>
  NAV.map((item) => (
    <li key={item.id}>
      <Link
        to={sectionLink(item.id)}
        className={linkClassName}
        aria-current={activeSection === item.id ? 'true' : undefined}
        onClick={onNavigate}>
        {item.label}
      </Link>
    </li>
  ))
