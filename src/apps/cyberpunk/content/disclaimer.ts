import { artbookMessages } from '@cyberpunk/i18n/messages'

export const DISCLAIMER = {
  ...artbookMessages.get().disclaimer,
  links: [
    { label: 'CD PROJEKT RED', href: 'https://www.cdprojektred.com' },
    { label: 'Cyberpunk 2077', href: 'https://www.cyberpunk.net' },
  ],
} as const
