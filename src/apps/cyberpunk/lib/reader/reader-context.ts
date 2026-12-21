import { createContext } from 'react'

export type ViewMode = 'spread' | 'single' | 'phone'
export type FxMode = 'full' | 'reduced'

type ReaderValue = {
  viewMode: ViewMode
  /** Phone portrait: every route renders its phone layout and the chrome lives in a drawer. */
  isPhone: boolean
  canToggleView: boolean
  toggleViewMode: () => void
  zoom: number
  zoomIn: () => void
  zoomOut: () => void
  resetZoom: () => void
  fx: FxMode
  toggleFx: () => void
}

export const ReaderContext = createContext<ReaderValue | null>(null)
