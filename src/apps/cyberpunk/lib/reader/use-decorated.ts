import { useReader } from './use-reader'

/**
 * Whether sheet bodies carry their decoration (stickers, overlays, rules). Phone layouts spend no
 * space on it, so it is off there.
 */
export const useDecorated = () => !useReader().isPhone
