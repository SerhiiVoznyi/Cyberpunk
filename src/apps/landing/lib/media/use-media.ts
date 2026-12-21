import { useMediaQuery } from '@mantine/hooks'

/** Whether `query` matches, read during the first render so a layout never flips after mount. */
export const useMedia = (query: string) =>
  useMediaQuery(query, undefined, { getInitialValueInEffect: false })
