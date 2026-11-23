import { useCallback, useMemo } from 'react'
import { useLocalStorage } from '@mantine/hooks'

/**
 * Whether this reader proceeded past the Netwatch warning. Once engaged the Blackwall owns the
 * Netwatch route for good; start-over leaves it alone, and only clearing the site's stored data
 * brings the warning back. Every other route keeps working.
 */
export const useBlackwallGate = () => {
  const [breached, setBreached] = useLocalStorage<boolean>({
    key: 'sv:blackwall',
    defaultValue: false,
    getInitialValueInEffect: false,
  })

  const engage = useCallback(() => setBreached(true), [setBreached])

  return useMemo(() => ({ breached, engage }), [breached, engage])
}
