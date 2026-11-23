import { useEffect, useState } from 'react'
import { useLocalStorage, useReducedMotion } from '@mantine/hooks'

/**
 * Reduced motion from the OS or the reader's effects toggle. Reads the stored toggle directly,
 * because the lockdown renders without the reader provider.
 */
export const useCalmMotion = () => {
  const reduced = useReducedMotion()
  const [fx] = useLocalStorage<string>({
    key: 'sv:fx',
    defaultValue: 'full',
    getInitialValueInEffect: false,
  })
  return reduced || fx === 'reduced'
}

/** Types `text` out one character at a time; calm motion shows it whole. */
export const useTyped = (
  text: string,
  {
    speed = 24,
    delay = 0,
    calm = false,
  }: { speed?: number; delay?: number; calm?: boolean },
) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (calm) return
    let tick = 0
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        setCount((current) => {
          if (current >= text.length) window.clearInterval(tick)
          return Math.min(current + 1, text.length)
        })
      }, speed)
    }, delay)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(tick)
    }
  }, [text, speed, delay, calm])

  const shown = calm ? text : text.slice(0, count)
  return { shown, done: shown.length >= text.length }
}

/** Counts 0 to 100 over `duration` ms after `delay`; calm motion lands on 100. */
export const useProgress = (
  duration: number,
  { delay = 0, calm = false }: { delay?: number; calm?: boolean },
) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (calm) return
    let frame = 0
    let started = 0
    const step = (now: number) => {
      started ||= now
      const next = Math.min(100, Math.round(((now - started) / duration) * 100))
      setValue(next)
      if (next < 100) frame = requestAnimationFrame(step)
    }
    const start = window.setTimeout(() => {
      frame = requestAnimationFrame(step)
    }, delay)
    return () => {
      window.clearTimeout(start)
      cancelAnimationFrame(frame)
    }
  }, [duration, delay, calm])

  return calm ? 100 : value
}
