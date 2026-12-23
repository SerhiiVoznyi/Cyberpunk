import { describe, expect, it } from 'vitest'

import { localizedPath, splitLocale, switchLocalePath } from './locale'
import { pluralizer } from './plural'

describe('locale paths', () => {
  it.each([
    ['/', { locale: null, path: '/' }],
    ['/blog/ukraine', { locale: null, path: '/blog/ukraine' }],
    ['/uk', { locale: 'uk', path: '/' }],
    ['/uk/', { locale: 'uk', path: '/' }],
    ['/pl/blog/x', { locale: 'pl', path: '/blog/x' }],
    ['/UA/cyberpunk', { locale: 'uk', path: '/cyberpunk' }],
    ['/en/blog', { locale: 'en', path: '/blog' }],
  ])('splits %s', (pathname, expected) => {
    expect(splitLocale(pathname)).toEqual(expected)
  })

  it('prefixes every language but the default', () => {
    expect(localizedPath('en', '/blog')).toBe('/blog')
    expect(localizedPath('uk', '/blog')).toBe('/uk/blog')
    expect(localizedPath('pl', '/')).toBe('/pl')
    expect(localizedPath('en', '/')).toBe('/')
  })

  it('names the default language when switching to it', () => {
    expect(switchLocalePath('en', '/')).toBe('/en')
    expect(switchLocalePath('en', '/blog')).toBe('/en/blog')
  })
})

describe('plurals', () => {
  it.each([
    [1, 'стаття'],
    [3, 'статті'],
    [5, 'статей'],
    [12, 'статей'],
    [21, 'стаття'],
  ])('Ukrainian %i', (count, word) => {
    const forms = { one: 'стаття', few: 'статті', many: 'статей', other: 'статті' }
    expect(pluralizer('uk')(count, forms)).toBe(word)
  })

  it.each([
    [1, 'rok'],
    [3, 'lata'],
    [12, 'lat'],
    [22, 'lata'],
  ])('Polish %i', (count, word) => {
    const forms = { one: 'rok', few: 'lata', many: 'lat', other: 'roku' }
    expect(pluralizer('pl')(count, forms)).toBe(word)
  })
})
