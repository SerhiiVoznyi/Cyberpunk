import type { Location } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { initialTurn, turnReducer } from './turn-machine'

const at = (pathname: string, search = ''): Location => ({
  pathname,
  search,
  hash: '',
  state: null,
  key: pathname + search,
})

describe('turnReducer', () => {
  it('turns through exiting and entering, swapping the location in on commit', () => {
    let turn = initialTurn(at('/'), false)
    turn = turnReducer(turn, {
      type: 'navigate',
      location: at('/profile'),
      locked: false,
      direction: 'forward',
      breach: false,
    })
    expect(turn).toMatchObject({ phase: 'exiting', target: '/profile' })
    expect(turn.displayed.pathname).toBe('/')
    turn = turnReducer(turn, { type: 'exited', location: at('/profile') })
    expect(turn.phase).toBe('entering')
    expect(turn.displayed.pathname).toBe('/profile')
    expect(turnReducer(turn, { type: 'entered' }).phase).toBe('idle')
  })

  it('plays the breach between the halves when the turn asks for it', () => {
    let turn = turnReducer(initialTurn(at('/'), false), {
      type: 'navigate',
      location: at('/experience'),
      locked: false,
      direction: 'forward',
      breach: true,
    })
    turn = turnReducer(turn, { type: 'exited', location: at('/experience') })
    expect(turn.phase).toBe('breaching')
    expect(turn.displayed.pathname).toBe('/')
    turn = turnReducer(turn, { type: 'commit', location: at('/experience') })
    expect(turn).toMatchObject({ phase: 'entering', displayedLocked: false })
  })

  it('turns a solved riddle into the page without a breach', () => {
    const locked = initialTurn(at('/contact'), true)
    const turn = turnReducer(locked, { type: 'lockChanged', locked: false })
    expect(turn).toMatchObject({ phase: 'exiting', breach: false, targetLocked: false })
    expect(turnReducer(turn, { type: 'exited', location: at('/contact') }).displayedLocked).toBe(
      false,
    )
  })

  it('takes query changes without a turn', () => {
    const turn = turnReducer(initialTurn(at('/blog'), false), {
      type: 'queryChanged',
      location: at('/blog', '?q=ai'),
    })
    expect(turn).toMatchObject({ phase: 'idle' })
    expect(turn.displayed.search).toBe('?q=ai')
  })
})
