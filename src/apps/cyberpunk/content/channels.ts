import { artbookMessages } from '@cyberpunk/i18n/messages'

import { PROFILE } from './profile'

const { handles, links } = PROFILE

/** The contact channels, as the artbook lists them. */
export const CHANNELS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    detail: `in/${handles.linkedIn}`,
    href: links.linkedIn,
    icon: 'lab la-linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    detail: handles.gitHub,
    href: links.gitHub,
    icon: 'lab la-github',
  },
  {
    id: 'email',
    label: artbookMessages.get().contactPage.email,
    detail: handles.email,
    href: links.email,
    icon: 'las la-envelope',
  },
] as const
