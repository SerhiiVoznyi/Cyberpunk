import { describe, expect, it } from 'vitest'

import { BREACH_GAME } from '@cyberpunk/content/breach-game'

import { buildBreachPuzzle } from './breach-code'
import { resolveBreachSettings } from './breach-config'

describe('buildBreachPuzzle', () => {
  it.each(['desktop', 'phone'] as const)(
    'draws the same %s puzzle for a seed',
    (preset) => {
      const { difficulty } = resolveBreachSettings(BREACH_GAME[preset])
      for (const seed of ['/contact', '/experience/**', 'game:breach-protocol']) {
        expect(buildBreachPuzzle(seed, difficulty)).toMatchSnapshot(seed)
      }
    },
  )
})
