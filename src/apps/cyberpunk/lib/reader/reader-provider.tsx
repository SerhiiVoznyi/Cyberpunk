import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { useMediaQuery } from '@mantine/hooks'

import { PHONE_QUERY, SINGLE_VIEW_QUERY } from '@cyberpunk/constants/breakpoints'
import { ZOOM } from '@cyberpunk/constants/reader'
import { STORAGE } from '@cyberpunk/constants/storage'

import { ReaderContext, type ViewMode } from './reader-context'
import { useStored } from './use-stored'

const clampZoom = (zoom: number) => Math.min(ZOOM.max, Math.max(ZOOM.min, zoom))

export const ReaderProvider = ({ children }: { children: ReactNode }) => {
  const isNarrow = useMediaQuery(SINGLE_VIEW_QUERY)
  // Read synchronously: phone and desktop render different layouts, so a first-frame guess would
  // mount the wrong one and turn it away immediately.
  const isPhone = useMediaQuery(PHONE_QUERY, undefined, { getInitialValueInEffect: false })
  const [preferredView, setPreferredView] = useStored(STORAGE.viewMode)
  const [fx, setFx] = useStored(STORAGE.fx)
  const [zoom, setZoom] = useState<number>(ZOOM.min)

  const viewMode: ViewMode = isPhone ? 'phone' : isNarrow ? 'single' : preferredView

  useEffect(() => {
    document.body.dataset.fx = fx
  }, [fx])

  // The disclaimer is mounted outside the reader, so it reads the view from the body.
  useEffect(() => {
    document.body.dataset.view = viewMode
    return () => {
      delete document.body.dataset.view
    }
  }, [viewMode])

  const toggleViewMode = useCallback(
    () => setPreferredView((mode) => (mode === 'spread' ? 'single' : 'spread')),
    [setPreferredView],
  )
  const toggleFx = useCallback(
    () => setFx((mode) => (mode === 'full' ? 'reduced' : 'full')),
    [setFx],
  )
  const zoomIn = useCallback(() => setZoom((value) => clampZoom(value + ZOOM.step)), [])
  const zoomOut = useCallback(() => setZoom((value) => clampZoom(value - ZOOM.step)), [])
  const resetZoom = useCallback(() => setZoom(ZOOM.min), [])

  const value = useMemo(
    () => ({
      viewMode,
      isPhone,
      canToggleView: !isNarrow && !isPhone,
      toggleViewMode,
      // Zoom and pan are desktop reading aids; the phone view always reads at 1x.
      zoom: isPhone ? ZOOM.min : zoom,
      zoomIn,
      zoomOut,
      resetZoom,
      fx,
      toggleFx,
    }),
    [viewMode, isPhone, isNarrow, toggleViewMode, zoom, zoomIn, zoomOut, resetZoom, fx, toggleFx],
  )

  return <ReaderContext value={value}>{children}</ReaderContext>
}
