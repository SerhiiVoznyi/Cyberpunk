import { type KeyboardEvent, type MouseEvent, useRef, useState } from 'react'

import { CLOSE_KEY } from '@cyberpunk/constants/hotkeys'

type ModalDialogOptions = {
  /** Also close when a link inside is clicked, for panels whose links may not change the path. */
  closeOnLink?: boolean
}

/**
 * Open state and handlers for a native modal `<dialog>`. Spread `dialogProps` on it: a click on the
 * dialog itself landed on the backdrop and closes it, and keys stay inside so reader hotkeys
 * (arrows turn pages, Escape opens the map) never fire behind the modal.
 */
export const useModalDialog = ({ closeOnLink = false }: ModalDialogOptions = {}) => {
  const ref = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const open = () => {
    ref.current?.showModal()
    setIsOpen(true)
  }

  const close = () => ref.current?.close()

  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    const { target, currentTarget } = event
    const onLink = closeOnLink && target instanceof Element && target.closest('a[href]')
    if (target === currentTarget || onLink) close()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    event.stopPropagation()
    if (event.key === CLOSE_KEY) {
      event.preventDefault()
      close()
    }
  }

  return {
    isOpen,
    open,
    close,
    dialogProps: { ref, onClick, onKeyDown, onClose: () => setIsOpen(false) },
  }
}
