import type { AnchorHTMLAttributes } from 'react'

import { COMMON } from '@landing/content/common'

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'>

/** A link that opens in a new tab and says so to screen readers. */
export const ExternalLink = ({ children, ...rest }: ExternalLinkProps) => (
  <a
    {...rest}
    target="_blank"
    rel="noreferrer">
    {children}
    <span className="visually-hidden">{COMMON.newTab}</span>
  </a>
)
