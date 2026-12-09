import { type RefObject, useEffect } from 'react'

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

    let frame = 0
    let visible = false

    const write = () => {
      frame = 0
      const rect = card.getBoundingClientRect()
      const half = (window.innerHeight + rect.height) / 2
      const offset = window.innerHeight / 2 - (rect.top + rect.height / 2)
      const progress = Math.min(Math.max(offset / half, -1), 1)
      card.style.setProperty('--work-scroll', progress.toFixed(4))
    }

    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(write)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })

    observer.observe(card)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      card.style.removeProperty('--work-scroll')
    }
  }, [ref, reduceMotion])
}
