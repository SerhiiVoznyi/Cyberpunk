import { describe, expect, it } from 'vitest'

import {
  breachHashSeed,
  breachMulberry32,
  mapSeeded,
  mapSeedOf,
  skySeeded,
} from './legacy-generators.fixture'
import { hashString, SeededRandom } from './seeded-random'

const draw = (next: () => number, count = 50) => Array.from({ length: count }, next)

describe('SeededRandom', () => {
  it.each([0, 7, 38, 69, 97, 2077, 0xffffffff])(
    'matches every legacy generator for seed %i',
    (seed) => {
      const expected = draw(mapSeeded(seed))
      expect(draw(breachMulberry32(seed))).toEqual(expected)
      expect(draw(skySeeded(seed))).toEqual(expected)
      expect(draw(new SeededRandom(seed).next)).toEqual(expected)
    },
  )

  it.each(['', '/contact', '/experience/**', 'game:breach-protocol:sequence'])(
    'hashes %j like both legacy hashes',
    (text) => {
      expect(hashString(text)).toBe(breachHashSeed(text))
      expect(hashString(text)).toBe(mapSeedOf(text))
      expect(draw(SeededRandom.fromString(text).next)).toEqual(
        draw(breachMulberry32(breachHashSeed(text))),
      )
    },
  )

  it('draws helpers from the same sequence', () => {
    const reference = mapSeeded(2077)
    const random = new SeededRandom(2077)
    expect(random.int(10)).toBe(Math.floor(reference() * 10))
    expect(random.between(2, 4)).toBe(2 + reference() * 2)
    expect(random.pick(['a', 'b', 'c'])).toBe(
      ['a', 'b', 'c'][Math.floor(reference() * 3)],
    )
    expect(random.hex(4)).toBe(
      Math.floor(reference() * 0xffff)
        .toString(16)
        .toUpperCase()
        .padStart(4, '0'),
    )
  })
})
