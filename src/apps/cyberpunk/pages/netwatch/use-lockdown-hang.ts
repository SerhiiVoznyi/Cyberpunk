import { type RefObject, useEffect } from 'react'

import { LOCKDOWN } from '@cyberpunk/constants/netwatch'

/**
 * Once captured, the stage periodically "hangs": a beat of frozen, skewed jank, then a lurch. It
 * only toggles `data-hang` on the root; CSS does the rest, so it never actually blocks the thread.
 */
export const useLockdownHang = (ref: RefObject<HTMLElement | null>, active: boolean) => {
  useEffect(() => {
    const root = ref.current
    if (!active || !root) return
    let release = 0
    const hang = window.setInterval(() => {
      root.dataset.hang = ''
      release = window.setTimeout(() => delete root.dataset.hang, LOCKDOWN.hang.hangMs)
    }, LOCKDOWN.hang.everyMs)
    return () => {
      window.clearInterval(hang)
      window.clearTimeout(release)
      delete root.dataset.hang
    }
  }, [ref, active])
}
