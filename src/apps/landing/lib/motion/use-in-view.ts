import { type RefObject, useEffect, useState } from 'react'

/**
 * `undefined` until the observer first reports, then `false` or `true`; once `true` it stays and the
 * observer disconnects. Styles hide a pre-entrance state only for `false`, so content is visible
 * before this runs, without JavaScript or IntersectionObserver, and when an element is already on
 * screen at load.
 */
export const useInView = (
  ref: RefObject<Element | null>,
  rootMargin = '0px 0px -12% 0px',
) => {
  const [inView, setInView] = useState<boolean>()

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) observer.disconnect()
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return inView
}
