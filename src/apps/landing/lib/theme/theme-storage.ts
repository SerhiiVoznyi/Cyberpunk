import { isHexColor, type ThemeTokens } from './custom-palette'
import { type DisplaySettings, parseDisplay } from './display'
import {
  type ColorScheme,
  type CustomColors,
  CYBERPUNK_COLORS,
  type PresetId,
  PRESETS,
  RETIRED_SERPENT,
  THEME_STORAGE,
} from './themes'

/** What sessionStorage keeps for the custom theme; `tokens` and `scheme` let index.html paint it early. */
export type StoredCustom = {
  active: boolean
  colors: CustomColors
  scheme: ColorScheme
  tokens: ThemeTokens
}

// Storage can throw (privacy modes, quotas); a failed read means "no stored choice".
const read = (storage: () => Storage, key: string) => {
  try {
    return storage().getItem(key)
  } catch {
    return null
  }
}

const write = (storage: () => Storage, key: string, value: string) => {
  try {
    storage().setItem(key, value)
  } catch {
    // The choice still applies for this page view.
  }
}

export const readPreset = (): PresetId => {
  const stored = read(() => localStorage, THEME_STORAGE.preset)
  if (PRESETS.includes(stored as PresetId)) return stored as PresetId
  if (stored === RETIRED_SERPENT) return 'cyberpunk'
  const legacy = read(() => localStorage, THEME_STORAGE.legacy)
  return legacy === 'light' || legacy === 'dark' ? legacy : 'system'
}

export const writePreset = (preset: PresetId) =>
  write(() => localStorage, THEME_STORAGE.preset, preset)

export const readCustom = (): { active: boolean; colors: CustomColors } => {
  try {
    const parsed: unknown = JSON.parse(
      read(() => sessionStorage, THEME_STORAGE.custom) ?? 'null',
    )
    if (parsed && typeof parsed === 'object' && 'colors' in parsed) {
      const { active, colors } = parsed as Partial<StoredCustom>
      if (
        colors &&
        isHexColor(colors.background) &&
        isHexColor(colors.primary) &&
        isHexColor(colors.accent)
      ) {
        return { active: active === true, colors }
      }
    }
  } catch {
    // Malformed JSON: start from the defaults below.
  }
  return { active: false, colors: CYBERPUNK_COLORS }
}

export const writeCustom = (custom: StoredCustom) =>
  write(() => sessionStorage, THEME_STORAGE.custom, JSON.stringify(custom))

export const readDisplay = (): DisplaySettings => {
  try {
    return parseDisplay(
      JSON.parse(read(() => localStorage, THEME_STORAGE.display) ?? 'null'),
    )
  } catch {
    return parseDisplay(null)
  }
}

export const writeDisplay = (display: DisplaySettings) =>
  write(() => localStorage, THEME_STORAGE.display, JSON.stringify(display))

/** Whether the "try a theme" callout was already dismissed; a failed read counts as seen, so it stays away. */
export const readHintSeen = () => {
  try {
    return localStorage.getItem(THEME_STORAGE.hint) === 'seen'
  } catch {
    return true
  }
}

export const writeHintSeen = () => write(() => localStorage, THEME_STORAGE.hint, 'seen')
