import './client-dossier.sass'

import { type CSSVars, cx } from '@cyberpunk/lib/cx'
import type { ClientRow } from '@cyberpunk/services'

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
    aria-label="Client trace">
    {rows.map((row, index) => (
      <div
        key={row.label}
        style={{ '--i': index } as CSSVars}>
        <dt>{row.label}</dt>
        <dd aria-live={row.label === 'IP address' ? 'polite' : undefined}>{row.value}</dd>
      </div>
    ))}
  </dl>
)
