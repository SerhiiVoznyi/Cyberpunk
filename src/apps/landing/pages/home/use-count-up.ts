import { type RefObject, useEffect, useState } from 'react'

import { COUNT_UP_MS, ENTRANCE_ROOT_MARGIN } from '@landing/constants/motion'

/** A prefix, the first number (with its decimals) and the rest: "~30%", "−40%", "99.9%+". */
const METRIC = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/

const easeOut = (t: number) => 1 - (1 - t) ** 3

/**
 * `value` with its number scaled by `progress` (0 to 1), keeping the prefix, suffix and decimal
 * places. At 1, or when the value holds no number, it is the value itself.
 */
export const countAt = (value: string, progress: number) => {
  const match = progress < 1 ? METRIC.exec(value) : null
  if (!match) return value
  const [, prefix, number, suffix] = match
  const decimals = number.split('.')[1]?.length ?? 0
  return `${prefix}${(Number(number) * progress).toFixed(decimals)}${suffix}`
}

/**
 * Progress of a one-time count-up for the numbers inside `ref`. It is 1 (the real values) unless the
 * element first reports below the fold with motion allowed; then 0 until it scrolls into view, and it
 * eases to 1. State changes only in observer and frame callbacks, so the real values show before
 * this runs and without IntersectionObserver.
 */
export const useCountUp = (ref: RefObject<Element | null>, reduceMotion: boolean) => {
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const element = ref.current
    if (reduceMotion || !element || typeof IntersectionObserver === 'undefined') return
    let first = true
    let armed = false
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (first) {
            armed = true
            setProgress(0)
          }
          first = false
          return
        }
        first = false
        observer.disconnect()
        if (!armed) {
          setProgress(1)
          return
        }
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / COUNT_UP_MS)
          setProgress(t < 1 ? easeOut(t) : 1)
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: ENTRANCE_ROOT_MARGIN },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref, reduceMotion])

  return reduceMotion ? 1 : progress
}
