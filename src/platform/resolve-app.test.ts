import { describe, expect, it } from 'vitest'

import { resolveApp } from './resolve-app'

describe('resolveApp', () => {
  it.each([
    ['/', { app: 'landing' }],
    ['/blog', { app: 'landing' }],
    ['/blog/some-post', { app: 'landing' }],
    ['/home', { app: 'landing', rewrite: '/' }],
    ['/home/x', { app: 'landing' }],
    ['/cyberpunk', { app: 'cyberpunk' }],
    ['/cyberpunk/profile', { app: 'cyberpunk' }],
    ['/Cyberpunk/profile', { app: 'cyberpunk', rewrite: '/cyberpunk/profile' }],
    ['/CYBERPUNK', { app: 'cyberpunk', rewrite: '/cyberpunk' }],
    ['/profile', { app: 'cyberpunk', rewrite: '/cyberpunk/profile' }],
    [
      '/experience/games/x',
      { app: 'cyberpunk', rewrite: '/cyberpunk/experience/games/x' },
    ],
    ['/Netwatch', { app: 'cyberpunk', rewrite: '/cyberpunk/Netwatch' }],
    ['/unknown', { app: 'landing' }],
    ['/en', { app: 'landing', rewrite: '/' }],
    ['/en/cyberpunk/profile', { app: 'cyberpunk', rewrite: '/cyberpunk/profile' }],
  ])('resolves %s in English', (pathname, expected) => {
    expect(resolveApp(pathname)).toEqual({ locale: 'en', ...expected })
  })

  it.each([
    ['/uk', { app: 'landing', locale: 'uk' }],
    ['/uk/', { app: 'landing', locale: 'uk', rewrite: '/uk' }],
    ['/ua/blog', { app: 'landing', locale: 'uk', rewrite: '/uk/blog' }],
    ['/pl/cyberpunk/profile', { app: 'cyberpunk', locale: 'pl' }],
    ['/uk/profile', { app: 'cyberpunk', locale: 'uk', rewrite: '/uk/cyberpunk/profile' }],
  ])('resolves %s by its prefix', (pathname, expected) => {
    expect(resolveApp(pathname)).toEqual(expected)
  })

  it('applies the stored language only when the URL names none', () => {
    expect(resolveApp('/blog', 'pl')).toEqual({
      app: 'landing',
      locale: 'pl',
      rewrite: '/pl/blog',
    })
    expect(resolveApp('/uk/blog', 'pl')).toEqual({ app: 'landing', locale: 'uk' })
    expect(resolveApp('/en/blog', 'pl')).toEqual({
      app: 'landing',
      locale: 'en',
      rewrite: '/blog',
    })
  })
})
