import './client-dossier.sass'

import { cssVars, cx } from '@/shared/dom/style'
import { NETWATCH_COPY } from '@cyberpunk/content/netwatch'

import type { ClientRow } from './client-info'

/** The trace readout; rows decode in one after another. */
export const ClientDossier = ({
  rows,
  className,
}: {
  rows: readonly ClientRow[]
  className?: string
}) => (
  <dl
    className={cx('netwatch-dossier', className)}
    aria-label={NETWATCH_COPY.clientTrace}>
    {rows.map((row, index) => (
      <div
        key={row.label}
        style={cssVars({ '--i': index })}>
        <dt>{row.label}</dt>
        <dd aria-live={row.live ? 'polite' : undefined}>{row.value}</dd>
      </div>
    ))}
  </dl>
)
