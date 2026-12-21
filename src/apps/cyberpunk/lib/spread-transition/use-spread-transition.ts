import { useCallback, useEffect, useReducer } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from '@mantine/hooks'

import { SKIP_BREACH_KEYS } from '@cyberpunk/constants/hotkeys'
import { TURN } from '@cyberpunk/constants/timing'
import { childOf, spreadAt, spreadOrder } from '@cyberpunk/content/spreads'

import { useBreachGate, useReader, useVisits } from '../reader'
import { initialTurn, turnReducer } from './turn-machine'

/**
 * Holds the rendered location back while the current spread turns away, then swaps it in.
 * Direction follows the registry order so paging back turns the page the other way.
 * The first visit to a chapter plays a breach between the two halves of the turn.
 */
export const useSpreadTransition = () => {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const { resetZoom, fx } = useReader()
  const { visited } = useVisits()
  const lockedNow = useBreachGate().isLocked(location.pathname)
  const [turn, dispatch] = useReducer(turnReducer, null, () =>
    initialTurn(location, lockedNow),
  )
  const { displayed, target, targetLocked, phase, breach } = turn

  // Child pages (journal entries, applications, games) never breach: there may be thousands,
  // and each one is a first visit. A locked route already shows the playable riddle, so it gets
  // no cinematic on top.
  const shouldBreach = (pathname: string, locked: boolean) => {
    if (locked || reducedMotion || fx === 'reduced') return false
    if (childOf(pathname) !== null) return false
    const spread = spreadAt(pathname)
    return spread !== undefined && !visited.has(spread.id)
  }

  // Decided here, before the shell records the visit, and kept for the whole turn.
  if (location.pathname !== target) {
    const from = spreadOrder(displayed.pathname)
    const to = spreadOrder(location.pathname)
    dispatch({
      type: 'navigate',
      location,
      locked: lockedNow,
      direction: from >= 0 && to >= 0 && to < from ? 'backward' : 'forward',
      breach: shouldBreach(location.pathname, lockedNow),
    })
  } else if (lockedNow !== targetLocked) {
    dispatch({ type: 'lockChanged', locked: lockedNow })
  } else if (
    location.pathname === displayed.pathname &&
    (location.search !== displayed.search || location.hash !== displayed.hash)
  ) {
    dispatch({ type: 'queryChanged', location })
  }

  const exitMs = reducedMotion ? 0 : TURN.exitMs
  const enterMs = reducedMotion ? TURN.reducedEnterMs : TURN.enterMs

  const commitTurn = useCallback(() => dispatch({ type: 'commit', location }), [location])

  useEffect(() => {
    if (phase === 'exiting') {
      const timer = window.setTimeout(() => {
        // Before the breach mounts: it lives inside the zoomed, panned stage canvas.
        resetZoom()
        dispatch({ type: 'exited', location })
      }, exitMs)
      return () => window.clearTimeout(timer)
    }
    if (phase === 'breaching') {
      const timer = window.setTimeout(commitTurn, TURN.breachMs)
      const onKeyDown = (event: KeyboardEvent) => {
        if (!SKIP_BREACH_KEYS.has(event.key)) return
        event.preventDefault()
        event.stopPropagation()
        commitTurn()
      }
      window.addEventListener('keydown', onKeyDown, true)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('keydown', onKeyDown, true)
      }
    }
    if (phase === 'entering') {
      const timer = window.setTimeout(() => dispatch({ type: 'entered' }), enterMs)
      return () => window.clearTimeout(timer)
    }
  }, [phase, breach, exitMs, enterMs, resetZoom, commitTurn, location])

  return {
    displayed,
    displayedLocked: turn.displayedLocked,
    target,
    phase,
    direction: turn.direction,
    exitMs,
    breachMs: TURN.breachMs,
    enterMs,
    skipBreach: commitTurn,
  }
}
