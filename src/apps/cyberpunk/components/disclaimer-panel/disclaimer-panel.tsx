import './disclaimer-panel.sass'

import { useId } from 'react'

import { DISCLAIMER } from '@cyberpunk/content/disclaimer'

import { DisplayTitle } from '../display-title/display-title'
import { HazardRule } from '../hazard-rule/hazard-rule'
import { HudButton } from '../hud-button/hud-button'
import { useModalDialog } from '../modal-dialog/use-modal-dialog'

export const DisclaimerPanel = () => {
  const { isOpen, open, close, dialogProps } = useModalDialog()
  const titleId = useId()

  return (
    <>
      <div className="disclaimer-tab">
        <button
          type="button"
          className="disclaimer-tab__button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={open}>
          <i
            className="las la-info-circle disclaimer-tab__icon"
            aria-hidden="true"
          />
          <span className="disclaimer-tab__label">{DISCLAIMER.label}</span>
        </button>
      </div>
      <dialog
        {...dialogProps}
        className="disclaimer-panel"
        aria-labelledby={titleId}>
        <div className="disclaimer-panel__body">
          <header className="disclaimer-panel__header">
            <p className="disclaimer-panel__kicker">{DISCLAIMER.kicker}</p>
            <HudButton
              icon="la-times"
              label={DISCLAIMER.close}
              className="disclaimer-panel__close"
              onClick={close}
            />
          </header>
          <div id={titleId}>
            <DisplayTitle
              lines={DISCLAIMER.title}
              level={2}
              size="md"
              tone="yellow"
            />
          </div>
          <HazardRule className="disclaimer-panel__rule" />
          {DISCLAIMER.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="disclaimer-panel__text">
              {paragraph}
            </p>
          ))}
          <ul className="disclaimer-panel__links">
            {DISCLAIMER.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="disclaimer-panel__link">
                  {link.label}
                  <i
                    className="las la-external-link-alt"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  )
}
