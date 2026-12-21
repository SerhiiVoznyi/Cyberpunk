import { PLATES } from '@cyberpunk/constants/assets'

import { byNewest, type Shelf } from '../collections'
import { VIDEO_DOWNLOADER } from './video-downloader'

/** Every application, newest first. Add one file per application and list it here. */
export const APPLICATIONS = byNewest([VIDEO_DOWNLOADER])

export const APPLICATIONS_SHELF: Shelf = {
  spreadId: 'applications',
  theme: 'blackwall',
  items: APPLICATIONS,
  noun: ['daemon', 'daemons'],
  kicker: 'Blackwall // daemon registry',
  plate: PLATES.blackwall,
  about: [
    'Behind the Blackwall every application I built runs as a daemon: designed, written and shipped end to end, outside the day job.',
    'Open a daemon to read its readme, its signature and the stack it runs on, then execute it from its links.',
  ],
  empty: 'No daemons uploaded yet.',
}
