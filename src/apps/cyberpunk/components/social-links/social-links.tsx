import './social-links.sass'

import { cx } from '@/shared/dom/style'
import { isExternalUrl } from '@/shared/format/url'
import { CHANNELS } from '@cyberpunk/content/channels'
import { CHROME } from '@cyberpunk/content/chrome'

type SocialLinksProps = {
  variant?: 'rows' | 'inline'
  className?: string
}

export const SocialLinks = ({ variant = 'rows', className }: SocialLinksProps) => (
  <ul className={cx('social-links', `social-links--${variant}`, className)}>
    {CHANNELS.map((channel) => {
      const external = isExternalUrl(channel.href)
      return (
        <li key={channel.id}>
          <a
            href={channel.href}
            className="social-links__link"
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}>
            <i
              className={channel.icon}
              aria-hidden="true"
            />
            <span className="social-links__label">{channel.label}</span>
            {variant === 'rows' && (
              <span className="social-links__detail">{channel.detail}</span>
            )}
            {external && <span className="social-links__hint">{CHROME.newTab}</span>}
          </a>
        </li>
      )
    })}
  </ul>
)
