import './back-to-top.sass'

import { useEffect, useState } from 'react'

import { BACK_TO_TOP_ANCHOR_SELECTOR, SITE_HOME_LINK_ID } from '@landing/constants/dom'
import { BACK_TO_TOP_FALLBACK_RATIO } from '@landing/constants/motion'
import { BACK_TO_TOP } from '@landing/content/home'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { ArrowUpIcon } from '../icons/icons'

/**
 * Past the anchor block once it has scrolled out above; pages without one use a scroll distance.
 * The anchor is looked up after mount, once the page around this control is in the document.
 */
const useScrolledPastAnchor = () => {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const anchor = document.querySelector(BACK_TO_TOP_ANCHOR_SELECTOR)
    if (anchor) {
      const observer = new IntersectionObserver(([entry]) => {
        setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0)
      })
      observer.observe(anchor)
      return () => observer.disconnect()
    }

    const update = () =>
      setPast(window.scrollY > window.innerHeight * BACK_TO_TOP_FALLBACK_RATIO)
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
