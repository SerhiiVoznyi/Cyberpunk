import { describe, expect, it } from 'vitest'

import artbookEn from '../../apps/cyberpunk/i18n/en'
import artbookPl from '../../apps/cyberpunk/i18n/pl'
import artbookUk from '../../apps/cyberpunk/i18n/uk'
import landingEn from '../../apps/landing/i18n/en'
import landingPl from '../../apps/landing/i18n/pl'
import landingUk from '../../apps/landing/i18n/uk'
import sharedEn from './messages/en'
import sharedPl from './messages/pl'
import sharedUk from './messages/uk'

/**
 * TypeScript already requires every key. This covers what it cannot see: lists of the same length,
 * and text that is blank in a translation although the original has some (or the other way round).
 */
const shape = (value: unknown): unknown => {
  if (typeof value === 'string') return value.trim() ? 'text' : 'blank'
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, shape(entry)]),
    )
  }
  return typeof value
}

// Languages order these sentences differently, so a part before or after the emphasis may be blank.
const ORDER_DEPENDENT = new Set(['before', 'after'])

const fixed = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(fixed)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        ORDER_DEPENDENT.has(key) ? 'text' : fixed(entry),
      ]),
    )
  }
  return value
}

/** Tag labels are optional per language, so they are compared on their own terms. */
const withoutTags = (messages: typeof sharedEn) => ({ ...messages, tags: undefined })

describe('dictionaries', () => {
  it.each([
    ['shared uk', withoutTags(sharedUk), withoutTags(sharedEn)],
    ['shared pl', withoutTags(sharedPl), withoutTags(sharedEn)],
    ['landing uk', landingUk, landingEn],
    ['landing pl', landingPl, landingEn],
    ['artbook uk', artbookUk, artbookEn],
    ['artbook pl', artbookPl, artbookEn],
  ])('%s has the shape of the English one', (_, translation, english) => {
    expect(fixed(shape(translation))).toEqual(fixed(shape(english)))
  })
})
