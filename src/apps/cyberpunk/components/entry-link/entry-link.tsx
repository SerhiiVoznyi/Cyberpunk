import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

import { prefetchOnIntent } from './prefetch-on-intent'

type EntryLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  slug: string
}

/** A router link to a journal entry that prefetches it on intent. */
export const EntryLink = ({ to, slug, ...rest }: EntryLinkProps) => (
  <Link
    to={to}
    {...rest}
    {...prefetchOnIntent(slug)}
  />
)
