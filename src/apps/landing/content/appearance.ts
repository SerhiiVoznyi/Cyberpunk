import type { Adjustment } from '@landing/lib/theme/custom-palette'
import type { CustomRole, ThemeId } from '@landing/lib/theme/themes'

/** Appearance popup copy. */
export const APPEARANCE = {
  button: 'Appearance',
  title: 'Appearance',
  close: 'Close appearance settings',
  intro: 'Choose how the site looks. A preset is remembered on this device.',
  legend: 'Theme',
  themes: {
    system: { label: 'System', description: 'Follows your device: light or dark.' },
    light: { label: 'Light', description: 'Slate and trust blue on a bright page.' },
    dark: { label: 'Dark', description: 'Navy and sky blue for low light.' },
    serpent: {
      label: 'Serpent',
      description: 'Midnight indigo and neon lavender from the logo.',
    },
    custom: { label: 'Custom', description: 'Pick your own three colours.' },
  } satisfies Record<ThemeId, { label: string; description: string }>,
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
} as const
