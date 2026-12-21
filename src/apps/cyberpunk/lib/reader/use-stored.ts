import { useLocalStorage } from '@mantine/hooks'

import type { StoredSetting } from '@cyberpunk/constants/storage'

/** A persisted reader setting; every hook on the same key shares one stored value. */
export const useStored = <T>({ key, defaultValue, sync }: StoredSetting<T>) =>
  useLocalStorage<T>({ key, defaultValue, getInitialValueInEffect: !sync })
