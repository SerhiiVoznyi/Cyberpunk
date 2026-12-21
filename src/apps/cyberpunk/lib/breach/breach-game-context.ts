import { createContext } from 'react'

import type { BreachRun } from './breach-run'

type BreachGameValue = {
  run: BreachRun
  /** Counts runs, so each retry can remount and restart its animations. */
  attempt: number
  timeMs: number
  hurryMs: number
  pick: (cell: number) => void
  retry: () => void
}

export const BreachGameContext = createContext<BreachGameValue | null>(null)
