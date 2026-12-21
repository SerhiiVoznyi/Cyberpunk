import { BREACH_COPY } from '@cyberpunk/content/breach'

import type { BreachCursor } from './breach-rules'
import type { BreachRun } from './breach-run'

export const seconds = (ms: number) => Math.round(ms / 1000)

const lineName = ({ axis, line }: BreachCursor) =>
  `${axis === 'row' ? 'row' : 'column'} ${line + 1}`

/** The status line the board shows and screen readers hear. */
export const statusFor = (run: BreachRun, timeMs: number, hurryMs: number) => {
  const { status } = BREACH_COPY
  if (run.phase === 'solved') return status.solved
  if (run.phase === 'failed') return run.failure === 'timeout' ? status.timeout : status.buffer
  if (run.phase === 'ready') return status.ready(seconds(timeMs))
  const left = run.hurry ? status.hurry(seconds(hurryMs)) : ''
  return `${status.running(run.codes.length, run.puzzle.buffer, run.codes.join(' '), lineName(run.cursor))}${left}`
}
