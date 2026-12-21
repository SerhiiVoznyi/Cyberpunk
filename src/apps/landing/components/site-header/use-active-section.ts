import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { ACTIVE_SECTION_BAND } from '@landing/constants/motion'
import { HOME_PATH } from '@landing/constants/routes'
import { NAV } from '@landing/content/home'

type SectionId = (typeof NAV)[number]['id']

/** The home section the reader is in, among the header's anchors; `null` elsewhere or between them. */
export const useActiveSection = (): SectionId | null => {
  const { pathname } = useLocation()
  const onHome = pathname === HOME_PATH
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    if (!onHome) return
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setActive(NAV.find((item) => visible.has(item.id))?.id ?? null)
      },
      { rootMargin: ACTIVE_SECTION_BAND },
    )
    for (const item of NAV) {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [onHome])

  return onHome ? active : null
}
