import { useEffect, useRef, useState } from 'react'

import { CONTACT, FOOTER } from '@landing/content/home'

import { CheckIcon, CopyIcon, MailIcon } from '../icons/icons'

type CopyState = 'idle' | 'done' | 'failed'

/** A confirmation is transient; a failure stays until the next attempt. */
const DONE_RESET_MS = 3000

const selectText = (node: Node) => {
  const selection = window.getSelection()
  if (!selection) return
  const range = document.createRange()
  range.selectNodeContents(node)
  selection.removeAllRanges()
  selection.addRange(range)
}

/** The email link with a copy button beside it; the result is announced politely. */
export const CopyEmail = () => {
  const [state, setState] = useState<CopyState>('idle')
  const addressRef = useRef<HTMLSpanElement>(null)
  const resetRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetRef.current), [])

  const copy = async () => {
    window.clearTimeout(resetRef.current)
    try {
      await navigator.clipboard.writeText(CONTACT.address)
      setState('done')
      resetRef.current = window.setTimeout(() => setState('idle'), DONE_RESET_MS)
    } catch {
      if (addressRef.current) selectText(addressRef.current)
      setState('failed')
    }
  }

  return (
    <div className="site-footer__email">
      <a
        href={CONTACT.href}
        className="site-footer__link">
        <MailIcon />
        <span className="visually-hidden">{`${FOOTER.emailLabel} `}</span>
        <span
          ref={addressRef}
          className="site-footer__address site-footer__text">
          {CONTACT.address}
        </span>
      </a>
      <button
        type="button"
        className="site-footer__icon-button"
        data-state={state}
        aria-label={FOOTER.copy.label}
        onClick={copy}>
        {state === 'done' ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span
        className={state === 'failed' ? 'site-footer__copy-error' : 'visually-hidden'}
        role="status">
        {state === 'done' && FOOTER.copy.done}
        {state === 'failed' && FOOTER.copy.failed}
      </span>
    </div>
  )
}
