import { cx } from '@/shared/style/css'

import type { ReactNode } from 'react'

import { type SectionId, sectionTitleId } from '@landing/constants/routes'

type HomeSectionProps = {
  id: SectionId
  /** The section's own block class, plus `landing-band` for the navy bands. */
  className: string
  children: ReactNode
}

/** A home section landmark, named by its `SectionHead`. */
export const HomeSection = ({ id, className, children }: HomeSectionProps) => (
  <section
    id={id}
    className={cx(className, 'landing-section')}
    aria-labelledby={sectionTitleId(id)}>
    {children}
  </section>
)
