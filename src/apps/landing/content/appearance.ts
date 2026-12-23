import { landingMessages } from '@landing/i18n/messages'
import type { Adjustment } from '@landing/lib/theme/custom-palette'
import type { DisplayKey, DisplaySettings, FontId } from '@landing/lib/theme/display'
import type { CustomRole, ThemeId } from '@landing/lib/theme/themes'

const TEXT = landingMessages.get().appearance

const FONT_NAMES = {
  jakarta: 'Plus Jakarta Sans',
  source: 'Source Sans 3',
  chakra: 'Chakra Petch',
  system: TEXT.display.systemFont,
} as const satisfies Record<FontId, string>

const FONT_OPTIONS = { theme: TEXT.display.themeDefault, ...FONT_NAMES }

/** The settings popup's copy: language, theme, custom colours, and text and layout. */
export const APPEARANCE = {
  ...TEXT,
  themes: TEXT.themes satisfies Record<
    ThemeId,
    { label: string; short: string; description: string }
  >,
  custom: {
    ...TEXT.custom,
    roles: TEXT.custom.roles satisfies Record<CustomRole, { label: string; hint: string }>,
  },
  adjustments: TEXT.adjustments satisfies Record<Adjustment, string>,
  display: {
    legend: TEXT.display.legend,
    intro: TEXT.display.intro,
    reset: TEXT.display.reset,
    /** "Theme default" names the font it stands for in the active theme. */
    themeDefault: (font: FontId) => `${TEXT.display.themeDefault} (${FONT_NAMES[font]})`,
    groups: {
      size: TEXT.display.size,
      heading: { legend: TEXT.display.heading, options: FONT_OPTIONS },
      body: { legend: TEXT.display.body, options: FONT_OPTIONS },
      leading: TEXT.display.leading,
      corners: TEXT.display.corners,
      motion: TEXT.display.motion,
    } satisfies {
      [K in DisplayKey]: { legend: string; options: Record<DisplaySettings[K], string> }
    },
  },
} as const
