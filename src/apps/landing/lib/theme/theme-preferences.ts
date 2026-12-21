import { local, type SafeStorage, session } from '@/shared/storage/safe-storage'
import { HINT_SEEN, RETIRED_SERPENT, THEME_STORAGE } from '@landing/constants/storage'
import { CYBERPUNK_COLORS, PRESETS } from '@landing/constants/theme'

import { isHexColor, type ThemeTokens } from './custom-palette'
import { type DisplaySettings, parseDisplay } from './display'
import type { ColorScheme, CustomColors, PresetId } from './themes'

/** What sessionStorage keeps for the custom theme; `tokens` and `scheme` let index.html paint it early. */
type StoredCustom = {
  active: boolean
  colors: CustomColors
  scheme: ColorScheme
  tokens: ThemeTokens
}

const isPreset = (value: unknown): value is PresetId =>
  PRESETS.some((preset) => preset === value)

const isCustomColors = (value: unknown): value is CustomColors =>
  typeof value === 'object' &&
  value !== null &&
  'background' in value &&
  'primary' in value &&
  'accent' in value &&
  isHexColor(value.background) &&
  isHexColor(value.primary) &&
  isHexColor(value.accent)

/**
 * The visitor's appearance choices, kept in Web Storage: the preset and display settings across
 * visits, the custom palette for the session. Reads migrate retired values; a failed read means
 * "no stored choice", and a failed write still applies the choice for this page view.
 */
export class ThemePreferences {
  constructor(
    private readonly device: SafeStorage,
    private readonly tab: SafeStorage,
  ) {}

  readPreset(): PresetId {
    const stored = this.device.get(THEME_STORAGE.preset)
    if (isPreset(stored)) return stored
    if (stored === RETIRED_SERPENT) return 'cyberpunk'
    const legacy = this.device.get(THEME_STORAGE.legacy)
    return legacy === 'light' || legacy === 'dark' ? legacy : 'system'
  }

  writePreset(preset: PresetId) {
    this.device.set(THEME_STORAGE.preset, preset)
  }

  readCustom(): { active: boolean; colors: CustomColors } {
    const stored = this.tab.getJSON(THEME_STORAGE.custom)
    if (stored && typeof stored === 'object' && 'colors' in stored) {
      const { colors } = stored
      if (isCustomColors(colors)) {
        return { active: 'active' in stored && stored.active === true, colors }
      }
    }
    return { active: false, colors: CYBERPUNK_COLORS }
  }

  writeCustom(custom: StoredCustom) {
    this.tab.setJSON(THEME_STORAGE.custom, custom)
  }

  readDisplay(): DisplaySettings {
    return parseDisplay(this.device.getJSON(THEME_STORAGE.display))
  }

  writeDisplay(display: DisplaySettings) {
    this.device.setJSON(THEME_STORAGE.display, display)
  }

  /** Whether the "try a theme" callout was already dismissed; a failed read counts as seen, so it stays away. */
  readHintSeen() {
    const stored = this.device.get(THEME_STORAGE.hint)
    return stored === null ? !this.device.available() : stored === HINT_SEEN
  }

  writeHintSeen() {
    this.device.set(THEME_STORAGE.hint, HINT_SEEN)
  }
}

export const themePreferences = new ThemePreferences(local, session)
