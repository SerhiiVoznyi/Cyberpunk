import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { buildBreachPuzzle } from './breach-code'
import { BreachGameContext } from './breach-game-context'
import { BreachRun } from './breach-run'
import { useBreachSettings } from './use-breach-settings'

type BreachGameProviderProps = {
  /** Stable per gate, so the puzzle is tied to the route being breached. */
  seed: string
  onSolved: () => void
  children: ReactNode
}

export const BreachGameProvider = ({
  seed,
  onSolved,
  children,
}: BreachGameProviderProps) => {
  const { difficulty, timeMs, hurryMs, solvedHoldMs } = useBreachSettings()
  const [attempt, setAttempt] = useState(0)
  const [run, setRun] = useState(() =>
    BreachRun.start(buildBreachPuzzle(`${seed}:0:${Date.now()}`, difficulty)),
  )

  const pick = useCallback((cell: number) => setRun((current) => current.pick(cell)), [])

  const retry = useCallback(() => {
    const next = attempt + 1
    setAttempt(next)
    setRun(BreachRun.start(buildBreachPuzzle(`${seed}:${next}:${Date.now()}`, difficulty)))
  }, [attempt, seed, difficulty])

  useEffect(() => {
    if (run.phase === 'running') {
      const hurry = window.setTimeout(
        () => setRun((current) => current.hurried()),
        timeMs - hurryMs,
      )
      const expire = window.setTimeout(() => setRun((current) => current.expired()), timeMs)
      return () => {
        window.clearTimeout(hurry)
        window.clearTimeout(expire)
      }
    }
    if (run.phase === 'solved') {
      const timer = window.setTimeout(onSolved, solvedHoldMs)
      return () => window.clearTimeout(timer)
    }
  }, [run.phase, onSolved, timeMs, hurryMs, solvedHoldMs])

  const value = useMemo(
    () => ({ run, attempt, timeMs, hurryMs, pick, retry }),
    [run, attempt, timeMs, hurryMs, pick, retry],
  )

  return <BreachGameContext value={value}>{children}</BreachGameContext>
}
