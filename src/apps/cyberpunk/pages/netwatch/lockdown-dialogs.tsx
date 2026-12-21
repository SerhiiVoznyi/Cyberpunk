import './lockdown-dialogs.sass'

import { useEffect, useRef, useState } from 'react'

import { cssVars } from '@/shared/dom/style'
import { randomBetween } from '@/shared/random/random'
import { POPUPS as TUNING } from '@cyberpunk/constants/netwatch'
import { POPUP_CYCLE, POPUPS, type PopupSpec } from '@cyberpunk/content/netwatch'

type OpenPopup = { id: number; spec: PopupSpec; x: number; y: number }

// Fake system/browser popups that pile up after the breach. They are theatre: the buttons never do
// anything real, close just respawns, and the whole stack is capped so nothing runs away.
export const LockdownDialogs = () => {
  const [open, setOpen] = useState<OpenPopup[]>([])
  const nextId = useRef(0)
  const step = useRef(0)

  const push = (spec: PopupSpec) =>
    setOpen((current) =>
      [
        ...current,
        {
          id: nextId.current++,
          spec,
          x: randomBetween(...TUNING.x),
          y: randomBetween(...TUNING.y),
        },
      ].slice(-TUNING.max),
    )

  const nextInCycle = () => {
    const kind = POPUP_CYCLE[step.current % POPUP_CYCLE.length]
    step.current += 1
    return POPUPS[kind]
  }

  // A close never really closes: dismissing one shoves the next from the cycle onto the stack.
  const dismiss = (id: number) => {
    setOpen((current) => current.filter((entry) => entry.id !== id))
    const next = nextInCycle()
    window.setTimeout(() => push(next), TUNING.respawnMs)
  }

  useEffect(() => {
    push(POPUPS.breach)
    const timer = window.setInterval(() => push(nextInCycle()), TUNING.everyMs)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div
      className="lockdown-dialogs"
      aria-hidden="true">
      {open.map((dialog, index) => (
        <div
          key={dialog.id}
          className="lockdown-dialog"
          data-tone={dialog.spec.tone}
          style={cssVars({ '--x': `${dialog.x}%`, '--y': `${dialog.y}%`, '--z': index })}>
          <header className="lockdown-dialog__bar">
            <span className="lockdown-dialog__title">
              <i
                className={`las ${dialog.spec.icon}`}
                aria-hidden="true"
              />
              {dialog.spec.title}
            </span>
            <button
              type="button"
              tabIndex={-1}
              className="lockdown-dialog__x"
              onClick={() => dismiss(dialog.id)}>
              ✕
            </button>
          </header>
          <p className="lockdown-dialog__body">{dialog.spec.body}</p>
          <div className="lockdown-dialog__actions">
            {dialog.spec.buttons.map((label, buttonIndex) => (
              <button
                key={label}
                type="button"
                tabIndex={-1}
                className="lockdown-dialog__button"
                data-primary={buttonIndex === 0 ? '' : undefined}
                onClick={() => dismiss(dialog.id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
