import { useEffect, useState } from 'react'

/** Past this many pixels the header lifts off the page (border and shadow). */
const SCROLLED_AFTER = 8

export const useHeaderScrolled = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLLED_AFTER)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return scrolled
}
