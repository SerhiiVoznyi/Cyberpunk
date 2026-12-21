import { describe, expect, it } from 'vitest'

import { SafeStorage } from '@/shared/storage/safe-storage'
import { THEME_STORAGE } from '@landing/constants/storage'
import { CYBERPUNK_COLORS, DEFAULT_DISPLAY } from '@landing/constants/theme'

import { ThemePreferences } from './theme-preferences'

const memory = (entries: Record<string, string> = {}): Storage => {
  const map = new Map(Object.entries(entries))
  return {
    get length() {
      return map.size
    },
    clear: () => map.clear(),
    getItem: (key) => map.get(key) ?? null,
    key: (index) => [...map.keys()][index] ?? null,
    removeItem: (key) => void map.delete(key),
    setItem: (key, value) => void map.set(key, value),
  }
}

const blocked = (): Storage => {
  throw new Error('SecurityError')
}

const preferences = (device: () => Storage, tab: () => Storage = () => memory()) =>
  new ThemePreferences(new SafeStorage(device), new SafeStorage(tab))

describe('ThemePreferences', () => {
  it('reads a stored preset and migrates retired ones', () => {
    expect(
      preferences(() => memory({ [THEME_STORAGE.preset]: 'dark' })).readPreset(),
    ).toBe('dark')
    expect(
      preferences(() => memory({ [THEME_STORAGE.preset]: 'serpent' })).readPreset(),
    ).toBe('cyberpunk')
    expect(
      preferences(() => memory({ [THEME_STORAGE.legacy]: 'light' })).readPreset(),
    ).toBe('light')
    expect(preferences(() => memory()).readPreset()).toBe('system')
    expect(preferences(blocked).readPreset()).toBe('system')
  })

  it('keeps only a valid custom palette', () => {
    const colors = { background: '#000000', primary: '#ffffff', accent: '#ff0000' }
    const stored = (value: unknown) =>
      preferences(
        () => memory(),
        () => memory({ [THEME_STORAGE.custom]: JSON.stringify(value) }),
      ).readCustom()
    expect(stored({ active: true, colors })).toEqual({ active: true, colors })
    expect(stored({ colors })).toEqual({ active: false, colors })
    expect(stored({ active: true, colors: { ...colors, accent: 'red' } })).toEqual({
      active: false,
      colors: CYBERPUNK_COLORS,
    })
  })

  it('parses display settings, falling back per key', () => {
    const device = memory({
      [THEME_STORAGE.display]: JSON.stringify({ size: 'xl', corners: 'oval' }),
    })
    expect(preferences(() => device).readDisplay()).toEqual({
      ...DEFAULT_DISPLAY,
      size: 'xl',
    })
  })

  it('treats the hint as seen once written, or when storage is blocked', () => {
    const device = memory()
    const prefs = preferences(() => device)
    expect(prefs.readHintSeen()).toBe(false)
    prefs.writeHintSeen()
    expect(prefs.readHintSeen()).toBe(true)
    expect(preferences(blocked).readHintSeen()).toBe(true)
  })
})
