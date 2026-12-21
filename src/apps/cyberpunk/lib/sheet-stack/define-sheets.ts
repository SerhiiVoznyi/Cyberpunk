import type { SheetMeta } from './sheet'

type SheetSpec = Omit<SheetMeta, 'id' | 'index'>

/**
 * A spread's sheets by id, front to back: each sheet's id is its key and its index its place, so
 * neither is written twice.
 */
export const defineSheets = <K extends string>(specs: Record<K, SheetSpec>) => {
  const sheets = {} as Record<K, SheetMeta>
  Object.keys(specs).forEach((id, position) => {
    const key = id as K
    sheets[key] = { ...specs[key], id, index: position + 1 }
  })
  return sheets
}
