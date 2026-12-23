import './breach-overlay.sass'

import { useEffect, useMemo, useState } from 'react'

import { BREACH_REPLAY } from '@cyberpunk/constants/timing'
import { BREACH_COPY } from '@cyberpunk/content/breach'
import { spreadAt } from '@cyberpunk/content/spreads'

import { BreachBoard, BreachRun, buildBreachPuzzle, useBreachSettings } from '../breach'
import { useReader } from '../reader'

type BreachOverlayProps = {
  /** The pathname being breached; seeds the matrix and names the target. */
  target: string
  /** How long the breach holds before the turn completes. */
  breachMs: number
  onSkip: () => void
}

/** The riddle board, replaying its own planted solution. Display only: a tap skips it. */
export const BreachOverlay = ({ target, breachMs, onSkip }: BreachOverlayProps) => {
  const { viewMode } = useReader()
  const settings = useBreachSettings()
  const puzzle = useMemo(
    () => buildBreachPuzzle(target, settings.difficulty),
    [target, settings],
  )
  const [step, setStep] = useState(0)
  const label = spreadAt(target)?.label ?? BREACH_COPY.unknown

  useEffect(() => {
    const { firstPick, lastPick } = BREACH_REPLAY
    const picks = puzzle.path.length
    const gap = (breachMs * (lastPick - firstPick)) / Math.max(picks - 1, 1)
    const timers = puzzle.path.map((_, index) =>
      window.setTimeout(() => setStep(index + 1), breachMs * firstPick + index * gap),
    )
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [puzzle, breachMs])

  const run = BreachRun.replay(puzzle, step)

  return (
    <div
      className="breach-overlay"
      data-view={viewMode}
      aria-hidden="true"
      onPointerDown={onSkip}>
      <div className="breach-overlay__console">
        <div className="breach-overlay__header">
          <span className="breach-overlay__title">{BREACH_COPY.protocol}</span>
          <span className="breach-overlay__target">
            {BREACH_COPY.ice} // <strong>{label}</strong>
          </span>
        </div>
        <div
          className="breach-overlay__board"
          inert>
          <BreachBoard
            run={run}
            attempt={0}
            timeMs={settings.timeMs}
            hurryMs={settings.hurryMs}
            clockMs={breachMs * (1 - BREACH_REPLAY.firstPick)}
            target={run.nextCode}
            previewed={null}
          />
        </div>
      </div>
    </div>
  )
}
