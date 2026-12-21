import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocalStorage } from '@mantine/hooks'

import { VISITS_KEY } from '@cyberpunk/constants/storage'
import { RESET_HOLD_MS } from '@cyberpunk/constants/timing'

import { useBreachGate } from './use-breach-gate'
import { EMPTY_VISITS, visitedIds, type VisitLog, withVisit } from './visit-log'

const useVisitStore = () =>
  useLocalStorage<VisitLog>({
    key: VISITS_KEY,
    defaultValue: EMPTY_VISITS,
    getInitialValueInEffect: false,
  })

/**
 * What this reader has opened, kept across visits: chapter ids, `<chapter>:<slug>` ids for
 * collection items, `post:<slug>` ids for the most recent entries, plus how many distinct
 * entries have been read.
 */
export const useVisits = () => {
  const [log] = useVisitStore()
  return useMemo(() => ({ visited: visitedIds(log), entryCount: log.entryCount }), [log])
}

/** Marks the spread or entry at the current URL as visited, once it is past any breach gate. */
export const useRecordVisit = () => {
  const { pathname } = useLocation()
  const [, setLog] = useVisitStore()
  const locked = useBreachGate().isLocked(pathname)

  useEffect(() => {
    if (locked) return
    setLog((log) => withVisit(log, pathname))
  }, [pathname, locked, setLog])
}

export type ResetVisitsState = 'idle' | 'armed' | 'cleared'

/**
 * A two-press "start over": the first press arms it, a second press within a few seconds forgets
 * every visit except the spread on screen and relocks every protected route, so perks relock and
 * chapters breach again.
 */
export const useResetVisits = () => {
  const { pathname } = useLocation()
  const [, setLog] = useVisitStore()
  const { relockAll } = useBreachGate()
  const [state, setState] = useState<ResetVisitsState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), RESET_HOLD_MS)
    return () => window.clearTimeout(timer)
  }, [state])

  const press = useCallback(() => {
    if (state !== 'armed') {
      setState('armed')
      return
    }
    setLog(withVisit(EMPTY_VISITS, pathname))
    relockAll()
    setState('cleared')
  }, [state, pathname, setLog, relockAll])

  return { state, press }
}
