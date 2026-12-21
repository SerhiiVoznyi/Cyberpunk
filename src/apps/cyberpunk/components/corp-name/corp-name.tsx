import './corp-name.sass'

import { Tooltip } from '@mantine/core'

import { cx } from '@/shared/dom/style'
import { TOOLTIP_DELAY_MS } from '@cyberpunk/constants/timing'
import { NDA_TOOLTIP_WIDTH } from '@cyberpunk/constants/ui'
import { type CorpId, CORPS, NDA_FOOTNOTE, NDA_NOTICE } from '@cyberpunk/content/corps'

type CorpNameProps = {
  corp: CorpId
  className?: string
}

export const CorpName = ({ corp, className }: CorpNameProps) => (
  <Tooltip
    label={NDA_NOTICE}
    multiline
    w={NDA_TOOLTIP_WIDTH}
    events={{ hover: true, focus: true, touch: true }}
    openDelay={TOOLTIP_DELAY_MS}
    classNames={{ tooltip: 'hud-tooltip corp-name__tooltip' }}>
    <button
      type="button"
      className={cx('corp-name', className)}>
      {CORPS[corp]}
      <span
        className="corp-name__mark"
        aria-hidden="true">
        *
      </span>
      <span className="corp-name__notice"> (real name replaced under NDA)</span>
    </button>
  </Tooltip>
)

export const NdaNote = ({ className }: { className?: string }) => (
  <p className={cx('nda-note', className)}>
    <span aria-hidden="true">* </span>
    {NDA_FOOTNOTE}
  </p>
)
