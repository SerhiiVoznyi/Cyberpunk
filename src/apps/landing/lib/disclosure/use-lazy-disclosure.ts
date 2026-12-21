import { useCallback, useState } from 'react'

/**
 * Open state for a lazily loaded overlay: `requested` turns true on the first open and stays, so the
 * overlay's chunk loads once and then keeps its close transition.
 */
export const useLazyDisclosure = () => {
  const [opened, setOpened] = useState(false)
  const [requested, setRequested] = useState(false)

  const open = useCallback(() => {
    setRequested(true)
    setOpened(true)
  }, [])

  const close = useCallback(() => setOpened(false), [])

  return { opened, requested, open, close }
}
