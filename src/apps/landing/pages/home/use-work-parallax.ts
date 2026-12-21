import { type RefObject, useEffect } from 'react'

import { WORK_SCROLL_VAR } from '@landing/constants/dom'
import { VisibleFrameLoop } from '@landing/lib/motion/visible-frame-loop'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

/**
 * Feeds the featured case study's scene parallax: `--work-scroll` on the card, from -1 (its centre at
 * the bottom of the viewport) to 1 (at the top), unitless. home-work.sass turns it into a small
 * offset. Runs only while the card is on screen and motion is allowed.
 */
export const useWorkParallax = (ref: RefObject<HTMLElement | null>) => {
  const { reduceMotion } = useLandingTheme()

  useEffect(() => {
    const card = ref.current
    if (!card || reduceMotion) return

    const loop = new VisibleFrameLoop(card, () => {
      const rect = card.getBoundingClientRect()
      const half = (window.innerHeight + rect.height) / 2
      const offset = window.innerHeight / 2 - (rect.top + rect.height / 2)
      const progress = Math.min(Math.max(offset / half, -1), 1)
      card.style.setProperty(WORK_SCROLL_VAR, progress.toFixed(4))
      return false
    })

    window.addEventListener('scroll', loop.schedule, { passive: true })
    window.addEventListener('resize', loop.schedule)
    return () => {
      loop.dispose()
      window.removeEventListener('scroll', loop.schedule)
      window.removeEventListener('resize', loop.schedule)
      card.style.removeProperty(WORK_SCROLL_VAR)
    }
  }, [ref, reduceMotion])
}
