import './lockdown-dialogs.sass'

import { useEffect, useRef, useState } from 'react'

import { type CSSVars } from '@cyberpunk/lib/cx'

// Fake system/browser popups that pile up after the breach. They are theatre: the buttons never do
// anything real, close just respawns, and the whole stack is capped so nothing runs away.
const OPEN_MAX = 5
const SPAWN_EVERY_MS = 2300

type DialogKind = 'breach' | 'browser' | 'lowmem' | 'alloc'

type DialogSpec = {
  kind: DialogKind
  tone: 'rogue' | 'browser' | 'os'
  title: string
  icon: string
  body: string
  buttons: string[]
}

const DIALOGS: Record<DialogKind, DialogSpec> = {
  breach: {
    kind: 'breach',
    tone: 'rogue',
    title: 'rogue.ai // memory',
    icon: 'la-skull',
    body: 'Blackwall breach confirmed. This node will now allocate against your client memory until the heap is exhausted. Reloading will not stop it. There is no Abort.',
    buttons: ['Proceed', 'Abort'],
  },
  browser: {
    kind: 'browser',
    tone: 'browser',
    title: 'Warning',
    icon: 'la-exclamation-triangle',
    body: 'This page is slowing down your browser. You can wait for it to become responsive or exit the page.',
    buttons: ['Wait', 'Exit page'],
  },
  lowmem: {
    kind: 'lowmem',
    tone: 'os',
    title: 'System — Low memory',
    icon: 'la-memory',
    body: 'Your system is running low on memory. Save your work and close applications to continue.',
    buttons: ['Close programs', 'Ignore'],
  },
  alloc: {
    kind: 'alloc',
    tone: 'rogue',
    title: 'rogue.ai // alloc',
    icon: 'la-hdd',
    body: 'heap.grow() :: reserving every page I can reach. thank you for the headroom.',
    buttons: ['OK'],
  },
}

// After the first explanation, the stack keeps shoving these at the reader.
const CYCLE: DialogKind[] = ['browser', 'lowmem', 'alloc', 'browser', 'lowmem']

type OpenDialog = { id: number; spec: DialogSpec; x: number; y: number }

const between = (min: number, max: number) => min + Math.random() * (max - min)

export const LockdownDialogs = () => {
  const [open, setOpen] = useState<OpenDialog[]>([])
  const nextId = useRef(0)
  const step = useRef(0)

  const push = (spec: DialogSpec) =>
    setOpen((current) =>
      [
        ...current,
        {
          id: nextId.current++,
          spec,
          x: between(16, 62),
          y: between(16, 58),
        },
      ].slice(-OPEN_MAX),
    )

  // A close never really closes: dismissing one shoves the next from the cycle onto the stack.
  const dismiss = (id: number) => {
    setOpen((current) => current.filter((entry) => entry.id !== id))
    const nextKind = CYCLE[step.current % CYCLE.length]
    step.current += 1
    window.setTimeout(() => push(DIALOGS[nextKind]), 420)
  }

  useEffect(() => {
    push(DIALOGS.breach)
    const timer = window.setInterval(() => {
      const nextKind = CYCLE[step.current % CYCLE.length]
      step.current += 1
      push(DIALOGS[nextKind])
    }, SPAWN_EVERY_MS)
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
          style={
            {
              '--x': `${dialog.x}%`,
              '--y': `${dialog.y}%`,
              '--z': index,
            } as CSSVars
          }>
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
