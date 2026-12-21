import './hud-button.sass'

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement } from 'react'
import { Tooltip } from '@mantine/core'

import { cx } from '@/shared/dom/style'
import { TOOLTIP_DELAY_MS } from '@cyberpunk/constants/timing'

type HudButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: string
  label: string
  /** Set for toggle buttons; renders aria-pressed. */
  pressed?: boolean
  variant?: 'ghost' | 'boxed'
}

const HudTooltip = ({ label, children }: { label: string; children: ReactElement }) => (
  <Tooltip
    label={label}
    events={{ hover: true, focus: true, touch: false }}
    openDelay={TOOLTIP_DELAY_MS}
    classNames={{ tooltip: 'hud-tooltip' }}>
    {children}
  </Tooltip>
)

const HudIcon = ({ icon }: { icon: string }) => (
  <i
    className={cx('las', icon)}
    aria-hidden="true"
  />
)

export const HudButton = ({
  icon,
  label,
  pressed,
  variant = 'boxed',
  className,
  ...rest
}: HudButtonProps) => (
  <HudTooltip label={label}>
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      className={cx('hud-button', `hud-button--${variant}`, className)}
      {...rest}>
      <HudIcon icon={icon} />
    </button>
  </HudTooltip>
)

type HudLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  href: string
  icon: string
  label: string
}

/** A plain document link drawn as a HUD button, for targets outside the artbook's router. */
export const HudLink = ({ icon, label, className, ...rest }: HudLinkProps) => (
  <HudTooltip label={label}>
    <a
      aria-label={label}
      className={cx('hud-button', 'hud-button--boxed', className)}
      {...rest}>
      <HudIcon icon={icon} />
    </a>
  </HudTooltip>
)
