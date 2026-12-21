import { useReducedMotion } from '@mantine/hooks'

import { STORAGE } from '@cyberpunk/constants/storage'

import { useStored } from './use-stored'

/**
 * Reduced motion from the OS or the reader's effects toggle. Reads the stored toggle itself, during
 * the first render, so it also works where the reader provider is absent (the Blackwall lockdown).
 */
export const useCalmMotion = () => {
  const reduced = useReducedMotion()
  const [fx] = useStored({ ...STORAGE.fx, sync: true })
  return reduced || fx === 'reduced'
}
