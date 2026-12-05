import { type RefObject, useEffect } from 'react'

const EASE = 0.12

/**
 * Feeds the hero's parallax: `--hero-scroll` (pixels scrolled into the hero, unitless) and
 * `--hero-pointer-x` / `--hero-pointer-y` (-1 to 1 from the hero's centre, eased toward the pointer).
 * The star layers in hero-sky.sass turn them into offsets; the text and mountains stay still. Runs only while the hero is
 * on screen and motion is allowed; the pointer is followed only on devices that hover.
 */
export const useHeroParallax = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const hero = ref.current
    if (!hero) return

    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const hover = matchMedia('(hover: hover) and (pointer: fine)')
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0
    let visible = false

    const write = () => {
      frame = 0
      current.x += (target.x - current.x) * EASE
      current.y += (target.y - current.y) * EASE
      const scrolled = Math.min(Math.max(window.scrollY, 0), hero.offsetHeight)
      hero.style.setProperty('--hero-scroll', scrolled.toFixed(1))
      hero.style.setProperty('--hero-pointer-x', current.x.toFixed(4))
      hero.style.setProperty('--hero-pointer-y', current.y.toFixed(4))
      const settling =
        Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001
      if (settling) schedule()
    }

    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(write)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!hover.matches) return
      const rect = hero.getBoundingClientRect()
      target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      target.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      schedule()
    }

    const onPointerLeave = () => {
      target.x = 0
      target.y = 0
      schedule()
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })

    const stop = () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
      cancelAnimationFrame(frame)
      frame = 0
      for (const name of ['--hero-scroll', '--hero-pointer-x', '--hero-pointer-y'])
        hero.style.removeProperty(name)
    }

    const start = () => {
      observer.observe(hero)
      window.addEventListener('scroll', schedule, { passive: true })
      hero.addEventListener('pointermove', onPointerMove)
      hero.addEventListener('pointerleave', onPointerLeave)
    }

    const sync = () => {
      stop()
      if (motion.matches) start()
    }

    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      stop()
    }
  }, [ref])
}
