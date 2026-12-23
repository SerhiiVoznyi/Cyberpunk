import { useLocation } from 'react-router-dom'
import { VisuallyHidden } from '@mantine/core'

import { CHROME } from '@cyberpunk/content/chrome'
import { NETWATCH } from '@cyberpunk/content/netwatch'
import { useSpreadNavigation } from '@cyberpunk/lib/reader'

export const SpreadAnnouncer = () => {
  const { index, total, spread, entry } = useSpreadNavigation()
  const { pathname } = useLocation()
  const message = !spread
    ? pathname === NETWATCH.path
      ? NETWATCH.announcement
      : CHROME.signalLostAnnouncement
    : `${CHROME.announceSpread(index + 1, total, spread.label)}${
        entry ? CHROME.announceEntry(entry.position, entry.total, entry.title) : ''
      }`

  return (
    <VisuallyHidden
      role="status"
      aria-live="polite">
      {message}
    </VisuallyHidden>
  )
}
