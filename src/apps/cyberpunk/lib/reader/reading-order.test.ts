import { describe, expect, it } from 'vitest'

import { ReadingOrder } from './reading-order'

const order = new ReadingOrder({ newest: 'newest-post', oldest: 'oldest-post' })
const entry = (newer: string | null, older: string | null) => ({ newer, older })

describe('ReadingOrder', () => {
  it('reads the chapters in registry order', () => {
    expect(order.previous('/', null)).toBeNull()
    expect(order.next('/', null)).toBe('/profile')
    expect(order.next('/profile', null)).toBe('/contact')
    expect(order.previous('/contact', null)).toBe('/profile')
  })

  it('files collection items between their chapter and the next', () => {
    expect(order.next('/experience/applications', null)).toBe(
      '/experience/applications/video-downloader',
    )
    expect(order.next('/experience/applications/video-downloader', null)).toBe(
      '/experience/games',
    )
    expect(order.previous('/experience/games', null)).toBe(
      '/experience/applications/video-downloader',
    )
    expect(order.previous('/experience/applications/video-downloader', null)).toBe(
      '/experience/applications',
    )
  })

  it('reads the Journal newest to oldest through each entry', () => {
    expect(order.next('/blog', null)).toBe('/blog/newest-post')
    expect(order.next('/blog/a', entry('b', 'c'))).toBe('/blog/c')
    expect(order.previous('/blog/a', entry('b', 'c'))).toBe('/blog/b')
    expect(order.previous('/blog/newest-post', entry(null, 'x'))).toBe('/blog')
    expect(order.hasNext('/blog/a', entry(null, null))).toBe(false)
  })

  it('treats an unknown path as before the first chapter', () => {
    expect(order.next('/nowhere', null)).toBe('/')
    expect(order.hasPrevious('/nowhere')).toBe(false)
  })
})
