import { CHAPTERS, childVisitId, JOURNAL_INDEX, SPREADS } from '@cyberpunk/content/spreads'
import type { useVisits } from '@cyberpunk/lib/reader'
import { getJournalManifest } from '@cyberpunk/services'

import { MAP_ROUTE, type MapStop } from './map-layout'

type Visits = ReturnType<typeof useVisits>

// Entries are filed under the Archive, so aiming at one brings its briefing forward.
export const briefingFor = (stop: MapStop) => {
  const id = stop.kind === 'entry' ? stop.parent : stop.id
  return CHAPTERS.some((chapter) => chapter.id === id) ? id : null
}

const childrenOf = (id: string) => MAP_ROUTE.filter((stop) => stop.parent === id)

/** The stops wired to `id`: its parent and its children. */
export const neighbours = (id: string) => {
  const stop = MAP_ROUTE.find((candidate) => candidate.id === id)
  return new Set([
    ...(stop?.parent ? [stop.parent] : []),
    ...childrenOf(id).map((child) => child.id),
  ])
}

// A perk's level is how much of it the reader has opened: the Archive counts every entry read, a
// collection counts its items, the Map counts chapters, anything else is one visit.
export const levelOf = (stop: MapStop, { visited, entryCount }: Visits) => {
  if (stop.spread.id === SPREADS[JOURNAL_INDEX].id) {
    const { total } = getJournalManifest()
    return { points: Math.min(entryCount, total), max: total }
  }
  const items = stop.spread.children?.slugs?.()
  if (stop.kind === 'chapter' && items && items.length > 0) {
    const ids = items.map((slug) => childVisitId(stop.spread, slug))
    return { points: ids.filter((id) => visited.has(id)).length, max: ids.length }
  }
  if (stop.kind === 'root') {
    return {
      points: CHAPTERS.filter((chapter) => visited.has(chapter.id)).length,
      max: CHAPTERS.length,
    }
  }
  return { points: visited.has(stop.id) ? 1 : 0, max: 1 }
}
