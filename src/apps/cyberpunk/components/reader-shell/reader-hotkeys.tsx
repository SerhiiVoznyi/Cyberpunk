import { useHotkeys } from '@mantine/hooks'

import { HOTKEYS } from '@cyberpunk/constants/hotkeys'
import { useSoundtrack } from '@cyberpunk/lib/audio'
import { useReader, useSpreadNavigation } from '@cyberpunk/lib/reader'

export const ReaderHotkeys = () => {
  const { index, goPrevious, goNext, goMap } = useSpreadNavigation()
  const { zoom, zoomIn, zoomOut, resetZoom } = useReader()
  const { isAvailable, toggleMute } = useSoundtrack()

  useHotkeys([
    [HOTKEYS.previous, goPrevious],
    [HOTKEYS.next, goNext],
    [HOTKEYS.mute, () => isAvailable && toggleMute()],
    ...HOTKEYS.zoomIn.map((key): [string, () => void] => [key, zoomIn]),
    [HOTKEYS.zoomOut, zoomOut],
    [
      HOTKEYS.back,
      () => {
        if (zoom > 1) resetZoom()
        else if (index !== 0) goMap()
      },
    ],
  ])

  return null
}
