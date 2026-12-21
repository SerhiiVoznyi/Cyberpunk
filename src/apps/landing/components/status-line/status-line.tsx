import { cx } from '@/shared/style/css'

import { PROFILE_FACTS } from '@/shared/profile'

type StatusLineProps = {
  className: string
  dotClassName?: string
}

/** The availability status behind a glowing dot. */
export const StatusLine = ({ className, dotClassName }: StatusLineProps) => (
  <p className={className}>
    <span
      className={cx('landing-status-dot', dotClassName)}
      aria-hidden="true"
    />
    {PROFILE_FACTS.availability.status}
  </p>
)
