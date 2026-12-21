import { type RefObject, useEffect } from 'react'

import { HERO_PARALLAX_VARS as VARS } from '@landing/constants/dom'
import { HOVER_POINTER_QUERY } from '@landing/constants/media'
import { PARALLAX_EASE, PARALLAX_SETTLE } from '@landing/constants/motion'
import { VisibleFrameLoop } from '@landing/lib/motion/visible-frame-loop'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

/**
 * Feeds the hero's parallax: `--hero-scroll` (pixels scrolled into the hero, unitless) and
 * `--hero-pointer-x` / `--hero-pointer-y` (-1 to 1 from the hero's centre, eased toward the pointer).
 * The star layers in hero-sky.sass turn them into offsets; the text and mountains stay still. Runs only while the hero is
 * on screen and motion is allowed (by the device and the Appearance popup); the pointer is followed
 * only on devices that hover.
 */
export const useHeroParallax = (ref: RefObject<HTMLElement | null>) => {
  const { reduceMotion } = useLandingTheme()

  useEffect(() => {
    const hero = ref.current
    if (!hero || reduceMotion) return

    const hover = matchMedia(HOVER_POINTER_QUERY)
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const loop = new VisibleFrameLoop(hero, () => {
      current.x += (target.x - current.x) * PARALLAX_EASE
      current.y += (target.y - current.y) * PARALLAX_EASE
      const scrolled = Math.min(Math.max(window.scrollY, 0), hero.offsetHeight)
      hero.style.setProperty(VARS.scroll, scrolled.toFixed(1))
      hero.style.setProperty(VARS.pointerX, current.x.toFixed(4))
      hero.style.setProperty(VARS.pointerY, current.y.toFixed(4))
      return (
        Math.abs(target.x - current.x) > PARALLAX_SETTLE ||
        Math.abs(target.y - current.y) > PARALLAX_SETTLE
      )
    })

    const onPointerMove = (event: PointerEvent) => {
      if (!hover.matches) return
      const rect = hero.getBoundingClientRect()
      target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      target.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      loop.schedule()
    }

    const onPointerLeave = () => {
      target.x = 0
      target.y = 0
      loop.schedule()
    }

    window.addEventListener('scroll', loop.schedule, { passive: true })
    hero.addEventListener('pointermove', onPointerMove)
    hero.addEventListener('pointerleave', onPointerLeave)
    return () => {
      loop.dispose()
      window.removeEventListener('scroll', loop.schedule)
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
      for (const name of Object.values(VARS)) hero.style.removeProperty(name)
    }
  }, [ref, reduceMotion])
}
