import { useEffect, useState } from 'react'

import { HEADER_SCROLLED_AFTER_PX } from '@landing/constants/motion'

/** Whether the header has lifted off the page (border and shadow). */
export const useHeaderScrolled = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > HEADER_SCROLLED_AFTER_PX)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return scrolled
}
