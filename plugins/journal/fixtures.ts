import { DEFAULT_LOCALE } from '../../src/shared/i18n/locale'
import type { Source } from './sources'

// Deterministic stand-in entries for load testing: `JOURNAL_FIXTURES=100000 npm run build`.
const FIXTURE_WORDS = [
  'signal',
  'monolith',
  'edge',
  'cache',
  'lambda',
  'queue',
  'mesh',
  'kernel',
  'vector',
  'shard',
  'proxy',
  'cold',
  'start',
  'night',
  'city',
  'ice',
  'daemon',
  'cluster',
  'latency',
  'token',
  'gateway',
  'schema',
  'drift',
  'replica',
  'outage',
  'rollout',
  'budget',
  'contract',
  'event',
  'saga',
]
const FIXTURE_TAGS = [
  'aws',
  'azure',
  'dotnet',
  'architecture',
  'leadership',
  'serverless',
  'ai',
  'security',
  'data',
  'devops',
  'testing',
  'performance',
  'messaging',
  'migration',
  'cloud',
  'api',
  ...Array.from({ length: 44 }, (_, index) => `ops-${index + 1}`),
]
const FIXTURE_SEED = 2077
/** The newest fixture's date; each older one is three hours earlier. */
const FIXTURE_START = Date.UTC(2026, 9, 31)
const FIXTURE_SPACING_MS = 3 * 3600_000

export const fixtures = (count: number): Source[] => {
  let state = FIXTURE_SEED
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)]

  return Array.from({ length: count }, (_, index) => {
    const words = Array.from({ length: 3 + Math.floor(random() * 3) }, () =>
      pick(FIXTURE_WORDS),
    )
    const title = `${words.join(' ').replace(/^\w/, (c) => c.toUpperCase())} ${index + 1}`
    const tags = [
      ...new Set(
        Array.from({ length: 1 + Math.floor(random() * 3) }, () => pick(FIXTURE_TAGS)),
      ),
    ]
    const paragraph = () =>
      Array.from({ length: 40 }, () => pick(FIXTURE_WORDS))
        .join(' ')
        .replace(/^\w/, (c) => c.toUpperCase())
    return {
      file: `fixture-${index + 1}`,
      slug: `fixture-${index + 1}`,
      locale: DEFAULT_LOCALE,
      title,
      date: new Date(FIXTURE_START - index * FIXTURE_SPACING_MS)
        .toISOString()
        .slice(0, 10),
      tags,
      summary: `${paragraph().slice(0, 140)}.`,
      draft: false,
      body: `## Field note\n\n${paragraph()}.\n\n${paragraph()}.\n`,
    }
  })
}
