import { describe, expect, it } from 'vitest'

import { BREACH_GAME } from '@cyberpunk/constants/breach'

import { buildBreachPuzzle } from './breach-code'
import { resolveBreachSettings } from './breach-config'
import { BreachRun } from './breach-run'

const puzzle = buildBreachPuzzle('/contact', resolveBreachSettings(BREACH_GAME.desktop).difficulty)

describe('BreachRun', () => {
  it('solves the puzzle along its planted path', () => {
    const run = puzzle.path.reduce((current, cell) => current.pick(cell), BreachRun.start(puzzle))
    expect(run.phase).toBe('solved')
    expect(run.matched).toBe(puzzle.sequence.length)
    expect(run.nextCode).toBeNull()
  })

  it('ignores an illegal pick and leaves the run unchanged', () => {
    const start = BreachRun.start(puzzle)
    const offRow = puzzle.size * (puzzle.size - 1)
    expect(start.canPick(offRow)).toBe(false)
    expect(start.pick(offRow)).toBe(start)
  })

  it('moves to running, then times out only while running', () => {
    const start = BreachRun.start(puzzle)
    expect(start.expired()).toBe(start)
    const running = start.pick(puzzle.path[0])
    expect(running.phase).toBe('running')
    expect(running.hurried().hurry).toBe(true)
    expect(running.expired()).toMatchObject({ phase: 'failed', failure: 'timeout' })
  })

  it('replays the planted path step by step', () => {
    expect(BreachRun.replay(puzzle, 0).phase).toBe('ready')
    expect(BreachRun.replay(puzzle, 1).phase).toBe('running')
    expect(BreachRun.replay(puzzle, puzzle.path.length).phase).toBe('solved')
    expect(BreachRun.replay(puzzle, 2).cursor).toEqual(
      puzzle.path.slice(0, 2).reduce((run, cell) => run.pick(cell), BreachRun.start(puzzle))
        .cursor,
    )
  })
})
