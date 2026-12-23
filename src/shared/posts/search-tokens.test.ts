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

  it('keeps Ukrainian words whole', () => {
    expect(tokenize("Архітектура та здоров'я систем")).toEqual([
      'архітектура',
      'здоровя',
      'систем',
    ])
  })

  it('matches Polish letters typed with or without accents', () => {
    expect(tokenize('Wdrożenie, zespół i światło')).toEqual(['wdrozenie', 'zespol', 'swiatlo'])
    expect(tokenize('zespol')).toEqual(tokenize('zespół'))
  })

  it('shards by prefix, tags by key', () => {
    expect(shardOf('architecture')).toBe('ar')
    expect(shardOf('архітектура')).toBe('u430-440')
    expect(shardOf(tagToken('ai'))).toBe('tag-ai')
  })
})
