import { useEffect, useRef, useState } from 'react'

type EphemeralStackOptions<T> = {
  firstMs: number
  everyMs: number
  /** How long each item stays before it closes itself. */
  lifeMs: number
  /** Items on screen at once; the oldest goes first. */
  max: number
  /** Builds the item for a spawn; read fresh on every spawn. */
  make: (id: number) => T
}

/** Items that pop in on a timer and close themselves, capped, for the lockdown's windows. */
export const useEphemeralStack = <T extends { id: number }>({
  firstMs,
  everyMs,
  lifeMs,
  max,
  make,
}: EphemeralStackOptions<T>) => {
  const [items, setItems] = useState<T[]>([])
  const makeRef = useRef(make)

  useEffect(() => {
    makeRef.current = make
  }, [make])

  useEffect(() => {
    let next = 0
    const timers = new Set<number>()
    const spawn = () => {
      const item = makeRef.current(next)
      next += 1
      setItems((current) => [...current, item].slice(-max))
      const close = window.setTimeout(() => {
        setItems((current) => current.filter((entry) => entry.id !== item.id))
        timers.delete(close)
      }, lifeMs)
      timers.add(close)
    }
    const first = window.setTimeout(spawn, firstMs)
    const every = window.setInterval(spawn, everyMs)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(every)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [firstMs, everyMs, lifeMs, max])

  return items
}
