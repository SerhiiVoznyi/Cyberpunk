import './back-to-top.sass'

import { useEffect, useState } from 'react'

import { BACK_TO_TOP } from '@landing/content/home'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { ArrowUpIcon } from '../icons/icons'
import { SITE_HOME_LINK_ID } from '../site-header/site-header'

/** Marks the block the button waits for (the home hero): it shows once that block has scrolled out above. */
const ANCHOR_SELECTOR = '[data-back-to-top-anchor]'

/** Pages without an anchor show the button after this share of a viewport has scrolled by. */
const FALLBACK_SCROLL_RATIO = 0.75

const useScrolledPastAnchor = () => {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const anchor = document.querySelector(ANCHOR_SELECTOR)
    if (anchor) {
      const observer = new IntersectionObserver(([entry]) => {
        setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0)
      })
      observer.observe(anchor)
      return () => observer.disconnect()
    }

    const update = () =>
      setPast(window.scrollY > window.innerHeight * FALLBACK_SCROLL_RATIO)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return past
}

/**
 * Floating control that scrolls to the top and hands focus to the header's home link, so keyboard
 * users start over there. Hidden (and out of the tab order) until the reader is past the hero.
 */
export const BackToTop = () => {
  const visible = useScrolledPastAnchor()
  const { reduceMotion } = useLandingTheme()

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
    document.getElementById(SITE_HOME_LINK_ID)?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      className="back-to-top"
      data-visible={visible}
      aria-label={BACK_TO_TOP.label}
      onClick={goTop}>
      <ArrowUpIcon />
    </button>
  )
}
