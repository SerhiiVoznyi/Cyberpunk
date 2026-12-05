import { Modal } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

import { APPEARANCE } from '@landing/content/appearance'
import {
  type CustomRole,
  THEME_IDS,
  THEME_SWATCHES,
  type ThemeId,
} from '@landing/lib/theme/themes'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { CheckIcon } from '../icons/icons'

const ROLES: readonly CustomRole[] = ['background', 'primary', 'accent']

const Swatches = ({ colors }: { colors: readonly string[] }) => (
  <span
    className="appearance__swatches"
    aria-hidden="true">
    {colors.map((color, index) => (
      <span
        key={`${color}-${index}`}
        style={{ background: color }}
      />
    ))}
  </span>
)

const CustomColorsPanel = () => {
  const { custom, palette, setCustomColor, resetCustom } = useLandingTheme()
  const notes = palette.adjustments
    .map((adjustment) => APPEARANCE.adjustments[adjustment])
    .join(' ')

  return (
    <fieldset className="appearance__custom">
      <legend className="appearance__legend">{APPEARANCE.custom.legend}</legend>
      <div className="appearance__colors">
        {ROLES.map((role) => (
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
 * The Appearance dialog: preset themes and a custom three-colour palette. Loaded on first open, so
 * it mounts already open and Mantine's own focus return never sees the opener; `onClosed` covers it.
 */
const AppearanceDialog = ({ opened, onClose, onClosed }: AppearanceDialogProps) => {
  const fullScreen = useMediaQuery('(max-width: 480px)')
  const { theme, custom, setTheme } = useLandingTheme()

  const swatchesFor = (id: ThemeId) =>
    id === 'custom'
      ? [custom.background, custom.primary, custom.accent]
      : THEME_SWATCHES[id]

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onClosed}
      returnFocus={false}
      title={APPEARANCE.title}
      size="lg"
      centered
      fullScreen={fullScreen}
      overlayProps={{ backgroundOpacity: 0.4 }}
      closeButtonProps={{ 'aria-label': APPEARANCE.close }}
      classNames={{
        content: 'appearance',
        header: 'appearance__header',
        title: 'appearance__title',
        body: 'appearance__body',
        close: 'appearance__close',
      }}>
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
              <Swatches colors={swatchesFor(id)} />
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
    </Modal>
  )
}

export default AppearanceDialog
