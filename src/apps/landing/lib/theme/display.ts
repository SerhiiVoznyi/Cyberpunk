import { DISPLAY_ATTRIBUTE_PREFIX } from '@landing/constants/dom'
import { DEFAULT_DISPLAY, DISPLAY_OPTIONS } from '@landing/constants/theme'

/**
 * Display settings from the Appearance popup's "Text and layout" section. They apply on top of every
 * theme and are kept on the device.
 */
export type DisplayKey = keyof typeof DISPLAY_OPTIONS
export type DisplaySettings = { [K in DisplayKey]: (typeof DISPLAY_OPTIONS)[K][number] }
export type FontId = Exclude<DisplaySettings['heading'], 'theme'>

export const DISPLAY_KEYS = Object.keys(DISPLAY_OPTIONS) as DisplayKey[]

export const displayAttribute = (key: DisplayKey) => `${DISPLAY_ATTRIBUTE_PREFIX}${key}`

// Mapped, so indexing by a generic key keeps the key's own option type.
const OPTIONS: { [K in DisplayKey]: readonly DisplaySettings[K][] } = DISPLAY_OPTIONS

/** The options of one setting, typed for that setting. */
export const optionsFor = <K extends DisplayKey>(key: K) => OPTIONS[key]

const isOption = <K extends DisplayKey>(
  key: K,
  value: unknown,
): value is DisplaySettings[K] => optionsFor(key).some((option) => option === value)

/** Keeps the valid stored values and falls back to the default for anything else. */
export const parseDisplay = (value: unknown): DisplaySettings => {
  const stored: Partial<Record<DisplayKey, unknown>> =
    value && typeof value === 'object' ? value : {}
  const settings = { ...DEFAULT_DISPLAY }
  for (const key of DISPLAY_KEYS) {
    const candidate = stored[key]
    if (isOption(key, candidate)) Object.assign(settings, { [key]: candidate })
  }
  return settings
}
