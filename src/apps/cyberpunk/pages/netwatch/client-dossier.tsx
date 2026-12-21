import './client-dossier.sass'

import { cssVars, cx } from '@/shared/dom/style'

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
    aria-label="Client trace">
    {rows.map((row, index) => (
      <div
        key={row.label}
        style={cssVars({ '--i': index })}>
        <dt>{row.label}</dt>
        <dd aria-live={row.label === 'IP address' ? 'polite' : undefined}>{row.value}</dd>
      </div>
    ))}
  </dl>
)
