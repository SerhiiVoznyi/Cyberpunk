import './breach-protocol-game.sass'

import type { ReactNode } from 'react'

import { FREE_PLAY_SEED } from '@cyberpunk/constants/breach'
import { BREACH_COPY } from '@cyberpunk/content/breach'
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
          {BREACH_COPY.playAgain} <span aria-hidden="true">{BREACH_COPY.retryNote}</span>
        </button>
      )}
    </div>
  )
}

export const BreachProtocolManual = () => (
  <>
    <p className="sheet-text sheet-text--lead">
      {BREACH_COPY.playLead}
    </p>
    <BreachRules />
    <p className="sheet-text">
      {BREACH_COPY.playHint}
    </p>
  </>
)
