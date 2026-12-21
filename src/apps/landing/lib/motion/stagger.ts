import { cssVars } from '@/shared/style/css'

/** Position in an entrance stagger: `--i`, which the section styles turn into a delay. */
export const stagger = (index: number) => cssVars({ '--i': index })
