import { artbookMessages } from '@cyberpunk/i18n/messages'

import type { CollectionItem } from '../collections'

export const VIDEO_DOWNLOADER: CollectionItem = {
  ...artbookMessages.get().applications.videoDownloader,
  slug: 'video-downloader',
  title: 'Video Downloader',
  date: '2026-12-07',
  status: 'live',
  stack: ['JavaScript', 'Chrome MV3', 'Python', 'yt-dlp', 'FFmpeg', 'PowerShell'],
  links: [
    {
      label: 'Video Downloader · ZIP · 68 KB',
      href: '/downloads/Chrome_Video_Downloader.zip',
      icon: 'la-download',
      download: true,
    },
  ],
}
