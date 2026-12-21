import './breach-protocol-game.sass'

import type { ReactNode } from 'react'

import { FREE_PLAY_SEED } from '@cyberpunk/constants/breach'
import {
  BreachGameProvider,
  BreachProtocol,
  BreachRules,
  useBreachGame,
} from '@cyberpunk/lib/breach'

// Free play never unlocks a route, so a solved run only waits for the next one.
const ignoreSolved = () => undefined

/** Holds the run above the sheet stack, so it survives the Play sheet being stacked. */
export const BreachProtocolSession = ({ children }: { children: ReactNode }) => (
  <BreachGameProvider
    seed={FREE_PLAY_SEED}
    onSolved={ignoreSolved}>
    {children}
  </BreachGameProvider>
)

export const BreachProtocolPlay = () => {
  const { run, retry } = useBreachGame()

  return (
    <div className="breach-protocol-game">
      <BreachProtocol />
      {run.phase === 'solved' && (
        <button
          type="button"
          className="breach-game__retry breach-protocol-game__again"
          onClick={retry}>
          Play again <span aria-hidden="true">// new matrix</span>
        </button>
      )}
    </div>
  )
}

export const BreachProtocolManual = () => (
  <>
    <p className="sheet-text sheet-text--lead">
      Land the target sequence in the buffer before it fills or the clock runs out.
    </p>
    <BreachRules />
    <p className="sheet-text">
      Press a sequence code to light its twins in the matrix and plan a route before the
      clock starts. New matrix rolls a fresh one at any time.
    </p>
  </>
)
