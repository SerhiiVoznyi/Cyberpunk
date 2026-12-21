import { useEffect, useRef, useState } from 'react'

import { BREACH_COPY } from '@cyberpunk/content/breach'

import { BreachBoard } from './breach-board'
import { useBreachGame } from './use-breach-game'

/** The playable riddle: the board wired to the `BreachGameProvider` above it. */
export const BreachProtocol = () => {
  const { run, attempt, timeMs, hurryMs, pick, retry } = useBreachGame()
  const matrixRef = useRef<HTMLDivElement>(null)
  const retryRef = useRef<HTMLButtonElement>(null)
  const acted = useRef(false)
  // A pressed sequence code previews its twins until the next pick or a new matrix.
  const [preview, setPreview] = useState<{
    attempt: number
    picks: number
    code: string
  } | null>(null)
  const picks = run.picked.length
  const previewed =
    run.playing && preview?.attempt === attempt && preview.picks === picks
      ? preview.code
      : null
  // Without a preview, the code the buffer needs next lights its twins in the matrix.
  const target = run.playing ? (previewed ?? run.nextCode) : null

  // A pick disables the button it was made with, so focus follows to the next legal line.
  useEffect(() => {
    if (!acted.current) return
    if (run.phase === 'failed') retryRef.current?.focus()
    else if (run.phase !== 'solved') {
      matrixRef.current
        ?.querySelector<HTMLButtonElement>('button:not(:disabled)')
        ?.focus()
    }
  }, [picks, run.phase, attempt])

  return (
    <BreachBoard
      run={run}
      attempt={attempt}
      timeMs={timeMs}
      hurryMs={hurryMs}
      target={target}
      previewed={previewed}
      controls={{
        canPick: (cell) => run.canPick(cell),
        onPick: (cell) => {
          acted.current = true
          pick(cell)
        },
        onPreview: (code) =>
          setPreview(previewed === code ? null : { attempt, picks, code }),
        onRetry: () => {
          acted.current = true
          retry()
        },
      }}
      matrixRef={matrixRef}
      retryRef={retryRef}
    />
  )
}

/** The pick rules, shared by the gate's manual and the free-play game's. */
export const BreachRules = () => (
  <ol className="sheet-list">
    {BREACH_COPY.rules.map((rule) => (
      <li key={rule}>{rule}</li>
    ))}
  </ol>
)
