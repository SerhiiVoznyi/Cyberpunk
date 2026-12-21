import type { Location } from 'react-router-dom'

export type SpreadPhase = 'idle' | 'exiting' | 'breaching' | 'entering'
export type TurnDirection = 'forward' | 'backward'

/** The page turn: what is on screen, where it is turning to, and how far the turn has got. */
export type TurnState = {
  displayed: Location
  displayedLocked: boolean
  target: string
  targetLocked: boolean
  phase: SpreadPhase
  direction: TurnDirection
  /** Whether this turn plays the breach between its halves; decided when it starts. */
  breach: boolean
}

export type TurnEvent =
  | {
      type: 'navigate'
      location: Location
      locked: boolean
      direction: TurnDirection
      breach: boolean
    }
  /** Cracking (or relocking) the route on screen turns the riddle into the page, or back. */
  | { type: 'lockChanged'; locked: boolean }
  /** Query changes (Journal search, filters, pages) stay on the same spread without a turn. */
  | { type: 'queryChanged'; location: Location }
  /** The outgoing spread finished turning away; `location` is the one to bring in. */
  | { type: 'exited'; location: Location }
  /** Bring `location` in now: the end of the breach, or a skip. */
  | { type: 'commit'; location: Location }
  | { type: 'entered' }

export const initialTurn = (location: Location, locked: boolean): TurnState => ({
  displayed: location,
  displayedLocked: locked,
  target: location.pathname,
  targetLocked: locked,
  phase: 'idle',
  direction: 'forward',
  breach: false,
})

const commit = (state: TurnState, location: Location): TurnState => ({
  ...state,
  displayed: location,
  displayedLocked: state.targetLocked,
  phase: 'entering',
})

export const turnReducer = (state: TurnState, event: TurnEvent): TurnState => {
  switch (event.type) {
    case 'navigate':
      return {
        ...state,
        target: event.location.pathname,
        targetLocked: event.locked,
        direction: event.direction,
        breach: event.breach,
        phase: 'exiting',
      }
    case 'lockChanged':
      return {
        ...state,
        targetLocked: event.locked,
        direction: 'forward',
        breach: false,
        phase: 'exiting',
      }
    case 'queryChanged':
      return { ...state, displayed: event.location }
    case 'exited':
      return state.breach ? { ...state, phase: 'breaching' } : commit(state, event.location)
    case 'commit':
      return commit(state, event.location)
    case 'entered':
      return { ...state, phase: 'idle' }
  }
}
