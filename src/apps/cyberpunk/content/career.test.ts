import { describe, expect, it } from 'vitest'

import { IMPACT as LANDING_IMPACT } from '@/shared/track-record'

import { IMPACT } from './career'

describe('impact metrics', () => {
  it('match the landing track record value for value', () => {
    expect(LANDING_IMPACT.map((metric) => metric.value)).toEqual(
      IMPACT.map((metric) => metric.value),
    )
  })
})
