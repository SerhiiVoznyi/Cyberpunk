import type { CSSProperties } from 'react'

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ')

/** Inline style that may also set custom properties. */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>

/** Types an inline style with custom properties, so it needs no cast. */
export const cssVars = (style: CSSVars): CSSVars => style
