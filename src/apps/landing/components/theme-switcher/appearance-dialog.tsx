import type { CSSProperties } from 'react'
import { Modal } from '@mantine/core'

import { DIALOG_FULL_SCREEN_QUERY } from '@landing/constants/media'
import {
  CORNER_PREVIEW,
  CUSTOM_ROLES,
  SIZE_PREVIEW,
  THEME_FONTS,
  THEME_IDS,
} from '@landing/constants/theme'
import { APPEARANCE_MODAL } from '@landing/constants/ui'
import { APPEARANCE } from '@landing/content/appearance'
import { useMedia } from '@landing/lib/media/use-media'
import { DISPLAY_KEYS, type DisplayKey, optionsFor } from '@landing/lib/theme/display'
import { swatchesFor } from '@landing/lib/theme/themes'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { CheckIcon, ChevronDownIcon } from '../icons/icons'
import { LanguageLinks } from './language-links'
import { ThemeSwatches } from './theme-swatches'

// Widened for lookups by an option value of any setting.
const SIZES: Readonly<Record<string, string>> = SIZE_PREVIEW
const CORNERS: Readonly<Record<string, string>> = CORNER_PREVIEW

const isFontKey = (key: DisplayKey): key is 'heading' | 'body' =>
  key === 'heading' || key === 'body'

/** One display setting as a row of radio chips; each option previews itself. */
const DisplayGroup = <K extends DisplayKey>({ name }: { name: K }) => {
  const { theme, display, setDisplay } = useLandingTheme()
  const group = APPEARANCE.display.groups[name]
  const labels: Record<string, string> = group.options

  const preview = (value: string): CSSProperties | undefined => {
    if (isFontKey(name)) {
      const font = value === 'theme' ? THEME_FONTS[theme][name] : value
      return { fontFamily: `var(--landing-font-${font})` }
    }
    if (name === 'size') return { fontSize: SIZES[value] }
    return undefined
  }

  const label = (value: string) =>
    isFontKey(name) && value === 'theme'
      ? APPEARANCE.display.themeDefault(THEME_FONTS[theme][name])
      : labels[value]

  return (
    <fieldset className="appearance__group">
      <legend className="appearance__group-legend">{group.legend}</legend>
      <div className="appearance__chips">
        {optionsFor(name).map((value) => (
          <label
            key={value}
            className="appearance__chip">
            <input
              type="radio"
              name={`landing-display-${name}`}
              value={value}
              className="visually-hidden"
              checked={display[name] === value}
              onChange={() => setDisplay(name, value)}
            />
            {name === 'corners' ? (
              <span
                className="appearance__corner"
                style={{ borderTopLeftRadius: CORNERS[value] }}
                aria-hidden="true"
              />
            ) : null}
            <span style={preview(value)}>{label(value)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const DisplayPanel = () => {
  const { resetDisplay } = useLandingTheme()

  // Collapsed by default, so the popup opens on the themes; each setting row is its own fieldset.
  return (
    <details className="appearance__display">
      <summary className="appearance__display-summary">
        <span className="appearance__display-heading">
          <span className="appearance__display-title">{APPEARANCE.display.legend}</span>
          <span className="appearance__session">{APPEARANCE.display.intro}</span>
        </span>
        <ChevronDownIcon className="appearance__display-chevron" />
      </summary>
      {DISPLAY_KEYS.map((key) => (
        <DisplayGroup
          key={key}
          name={key}
        />
      ))}
      <div className="appearance__footer">
        <button
          type="button"
          className="landing-button landing-button--secondary"
          onClick={resetDisplay}>
          {APPEARANCE.display.reset}
        </button>
      </div>
    </details>
  )
}

const CustomColorsPanel = () => {
  const { custom, palette, setCustomColor, resetCustom } = useLandingTheme()
  const notes = palette.adjustments
    .map((adjustment) => APPEARANCE.adjustments[adjustment])
    .join(' ')

  return (
    <fieldset className="appearance__custom">
      <legend className="appearance__legend">{APPEARANCE.custom.legend}</legend>
      <div className="appearance__colors">
        {CUSTOM_ROLES.map((role) => (
          <label
            key={role}
            className="appearance__color">
            <input
              type="color"
              className="appearance__picker"
              value={custom[role]}
              onChange={(event) => setCustomColor(role, event.target.value)}
            />
            <span className="appearance__color-text">
              <span className="appearance__color-name">
                {APPEARANCE.custom.roles[role].label}
              </span>
              <span className="appearance__color-hint">
                {APPEARANCE.custom.roles[role].hint}
              </span>
              <span className="appearance__hex">{custom[role].toUpperCase()}</span>
            </span>
          </label>
        ))}
      </div>
      <p
        className="appearance__notes"
        aria-live="polite">
        {notes}
      </p>
      <div className="appearance__footer">
        <p className="appearance__session">{APPEARANCE.custom.session}</p>
        <button
          type="button"
          className="landing-button landing-button--secondary"
          onClick={resetCustom}>
          {APPEARANCE.custom.reset}
        </button>
      </div>
    </fieldset>
  )
}

type AppearanceDialogProps = {
  opened: boolean
  onClose: () => void
  /** Runs once the close transition ends; the opener returns focus to its button here. */
  onClosed: () => void
}

/**
 * The Appearance dialog: the site language, preset themes, a custom three-colour palette, and text and layout settings. Loaded on first open, so
 * it mounts already open and Mantine's own focus return never sees the opener; `onClosed` covers it.
 */
export const AppearanceDialog = ({
  opened,
  onClose,
  onClosed,
}: AppearanceDialogProps) => {
  const fullScreen = useMedia(DIALOG_FULL_SCREEN_QUERY)
  const { theme, custom, setTheme } = useLandingTheme()

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onClosed}
      returnFocus={false}
      title={APPEARANCE.title}
      size={APPEARANCE_MODAL.size}
      centered
      fullScreen={fullScreen}
      overlayProps={APPEARANCE_MODAL.overlay}
      closeButtonProps={{ 'aria-label': APPEARANCE.close }}
      classNames={{
        content: 'appearance',
        header: 'appearance__header',
        title: 'appearance__title',
        body: 'appearance__body',
        close: 'appearance__close',
      }}>
      <LanguageLinks />
      <p className="appearance__intro">{APPEARANCE.intro}</p>
      <fieldset className="appearance__themes">
        <legend className="visually-hidden">{APPEARANCE.legend}</legend>
        <div className="appearance__grid">
          {THEME_IDS.map((id) => (
            <label
              key={id}
              className="appearance__option">
              <input
                type="radio"
                name="landing-theme"
                value={id}
                className="visually-hidden"
                checked={theme === id}
                onChange={() => setTheme(id)}
                data-autofocus={theme === id ? true : undefined}
              />
              <ThemeSwatches colors={swatchesFor(id, custom)} />
              <span className="appearance__label">{APPEARANCE.themes[id].label}</span>
              <span className="appearance__description">
                {APPEARANCE.themes[id].description}
              </span>
              <CheckIcon className="appearance__check" />
            </label>
          ))}
        </div>
      </fieldset>
      {theme === 'custom' ? <CustomColorsPanel /> : null}
      <DisplayPanel />
    </Modal>
  )
}
