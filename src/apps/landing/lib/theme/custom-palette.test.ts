import { describe, expect, it } from 'vitest'

import { derivePalette } from './custom-palette'

describe('derivePalette', () => {
  it.each([
    { background: '#0b1020', primary: '#22d3ee', accent: '#f59e0b' },
    { background: '#ffffff', primary: '#0ea5e9', accent: '#7c3aed' },
    { background: '#f5f5dc', primary: '#ffff00', accent: '#ffffff' },
    { background: '#777777', primary: '#888888', accent: '#000000' },
  ])('derives the same tokens for $background', (colors) => {
    expect(derivePalette(colors)).toMatchSnapshot()
  })
})
