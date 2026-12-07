import type { Adjustment } from '@landing/lib/theme/custom-palette'
import type { DisplayKey, DisplaySettings, FontId } from '@landing/lib/theme/display'
import type { CustomRole, ThemeId } from '@landing/lib/theme/themes'

const FONT_NAMES = {
  jakarta: 'Plus Jakarta Sans',
  source: 'Source Sans 3',
  chakra: 'Chakra Petch',
  system: 'System font',
} as const satisfies Record<FontId, string>

/** Appearance popup copy. */
export const APPEARANCE = {
  button: 'Appearance',
  /** The header button's accessible name, with the visible theme name in it. */
  buttonLabel: (theme: string) => `Appearance, current theme: ${theme}`,
  title: 'Appearance',
  close: 'Close appearance settings',
  intro: 'Choose how the site looks. A preset is remembered on this device.',
  legend: 'Theme',
  themes: {
    system: {
      label: 'System',
      short: 'System',
      description: 'Follows your device: light or dark.',
    },
    light: {
      label: 'Light',
      short: 'Light',
      description: 'Slate and trust blue on a bright page.',
    },
    dark: {
      label: 'Dark',
      short: 'Dark',
      description: 'Navy and sky blue for low light.',
    },
    cyberpunk: {
      label: 'Cyberpunk 2077',
      short: 'Cyberpunk',
      description: 'Night City black, signal yellow and cyan.',
    },
    custom: {
      label: 'Custom',
      short: 'Custom',
      description: 'Pick your own three colours.',
    },
  } satisfies Record<ThemeId, { label: string; short: string; description: string }>,
  custom: {
    legend: 'Your colours',
    roles: {
      background: { label: 'Background', hint: 'The page' },
      primary: { label: 'Primary', hint: 'Buttons and links' },
      accent: { label: 'Accent', hint: 'Highlights and bands' },
    } satisfies Record<CustomRole, { label: string; hint: string }>,
    session: 'Custom colours are kept for this browser session only.',
    reset: 'Reset custom colours',
  },
  adjustments: {
    text: 'Text was set to pure white or black to stay readable on this background.',
    primary: 'Primary was adjusted so buttons and links stay readable.',
    accent: 'Accent was adjusted so highlights stay readable on the bands.',
  } satisfies Record<Adjustment, string>,
  display: {
    legend: 'Text and layout',
    intro: 'Works with every theme and is remembered on this device.',
    reset: 'Reset text and layout',
    fontNames: FONT_NAMES,
    /** "Theme default" names the font it stands for in the active theme. */
    themeDefault: (font: FontId) => `Theme default (${FONT_NAMES[font]})`,
    groups: {
      size: {
        legend: 'Text size',
        options: { sm: 'Small', md: 'Default', lg: 'Large', xl: 'Extra large' },
      },
      heading: {
        legend: 'Heading font',
        options: { theme: 'Theme default', ...FONT_NAMES },
      },
      body: {
        legend: 'Body font',
        options: { theme: 'Theme default', ...FONT_NAMES },
      },
      leading: {
        legend: 'Line spacing',
        options: { compact: 'Compact', normal: 'Default', relaxed: 'Relaxed' },
      },
      corners: {
        legend: 'Corners',
        options: {
          theme: 'Theme default',
          rounded: 'Rounded',
          soft: 'Soft',
          sharp: 'Sharp',
        },
      },
      motion: {
        legend: 'Motion',
        options: { system: 'Follow my device', reduce: 'Reduce motion' },
      },
    } satisfies {
      [K in DisplayKey]: { legend: string; options: Record<DisplaySettings[K], string> }
    },
  },
  hint: {
    title: 'Make it yours.',
    body: 'Try Cyberpunk 2077, other fonts or a bigger text size.',
    action: 'Try it',
    dismiss: 'Dismiss',
  },
} as const
