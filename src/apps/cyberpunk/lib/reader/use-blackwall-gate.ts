import { useCallback, useMemo } from 'react'

import { STORAGE } from '@cyberpunk/constants/storage'

import { useStored } from './use-stored'

/**
 * Whether this reader proceeded past the Netwatch warning. Once engaged the Blackwall owns the
 * Netwatch route for good; start-over leaves it alone, and only clearing the site's stored data
 * brings the warning back. Every other route keeps working.
 */
export const useBlackwallGate = () => {
  const [breached, setBreached] = useStored(STORAGE.blackwall)

  const engage = useCallback(() => setBreached(true), [setBreached])

  return useMemo(() => ({ breached, engage }), [breached, engage])
}
