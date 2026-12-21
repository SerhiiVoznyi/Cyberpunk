import { type RefObject, useEffect, useState } from 'react'

import { ENTRANCE_ROOT_MARGIN } from '@landing/constants/motion'

/**
 * `undefined` until the observer first reports, then `false` or `true`; once `true` it stays and the
 * observer disconnects. Styles hide a pre-entrance state only for `false`, so content is visible
 * before this runs, without JavaScript or IntersectionObserver, and when an element is already on
 * screen at load.
 */
export const useInView = (ref: RefObject<Element | null>) => {
  const [inView, setInView] = useState<boolean>()

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) observer.disconnect()
      },
      { rootMargin: ENTRANCE_ROOT_MARGIN },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return inView
}
