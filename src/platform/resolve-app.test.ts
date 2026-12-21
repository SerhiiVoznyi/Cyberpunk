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
  ])('resolves %s', (pathname, expected) => {
    expect(resolveApp(pathname)).toEqual(expected)
  })
})
