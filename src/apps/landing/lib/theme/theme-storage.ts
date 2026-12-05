import { isHexColor, type ThemeTokens } from './custom-palette'
import {
  type ColorScheme,
  type CustomColors,
  type PresetId,
  PRESETS,
  SERPENT_COLORS,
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
  return { active: false, colors: SERPENT_COLORS }
}

export const writeCustom = (custom: StoredCustom) =>
  write(() => sessionStorage, THEME_STORAGE.custom, JSON.stringify(custom))
