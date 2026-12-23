import { PLATES } from '@cyberpunk/constants/assets'
import { artbookMessages } from '@cyberpunk/i18n/messages'

import { byNewest, type Shelf } from '../collections'
import { VIDEO_DOWNLOADER } from './video-downloader'

const { count, kicker, about, empty } = artbookMessages.get().applications

/** Every application, newest first. Add one file per application and list it here. */
export const APPLICATIONS = byNewest([VIDEO_DOWNLOADER])

export const APPLICATIONS_SHELF: Shelf = {
  spreadId: 'applications',
  theme: 'blackwall',
  items: APPLICATIONS,
  count,
  kicker,
  plate: PLATES.blackwall,
  about,
  empty,
}
