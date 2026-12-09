import { type RefObject } from 'react'

import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { useInView } from './use-in-view'

/** `data-inview` for an entrance group; left off when motion is reduced, so nothing waits. */
export const useEntrance = (ref: RefObject<HTMLElement | null>) => {
  const { reduceMotion } = useLandingTheme()
  const inView = useInView(ref)
  return reduceMotion || inView === undefined ? undefined : String(inView)
}
