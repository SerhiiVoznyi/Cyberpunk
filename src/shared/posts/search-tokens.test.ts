import { describe, expect, it } from 'vitest'

import { shardOf, tagToken, tokenize } from './search-tokens'

describe('search tokens', () => {
  it('splits, folds accents and drops stop words and single letters', () => {
    expect(tokenize('The Café of AI-driven .NET x 2026')).toEqual([
      'cafe',
      'ai',
      'driven',
      'net',
      '2026',
    ])
  })

  it('shards by prefix, tags by key', () => {
    expect(shardOf('architecture')).toBe('ar')
    expect(shardOf(tagToken('ai'))).toBe('tag-ai')
  })
})
