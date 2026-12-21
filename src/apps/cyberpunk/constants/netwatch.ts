// Tuning for the Netwatch trap and the Blackwall lockdown. Ranges are [min, max); positions are
// percentages of the screen, durations milliseconds unless they say seconds.

export const LOCKDOWN = {
  /** How long the takeover plays before the captured screen. */
  intrusionMs: 4200,
  /** The takeover bar starts after `delayMs` and fills `leadMs` before the intrusion ends. */
  progress: { delayMs: 300, leadMs: 900 },
  /** Once captured, the screen freezes for `hangMs` every `everyMs`. */
  hang: { everyMs: 5200, hangMs: 620 },
  /** The lost agent's farewell starts typing after the panel's entrance. */
  agentDelayMs: 1600,
  rain: {
    columns: 30,
    glyphs: 28,
    /** Each column sits within this many percent of its slot. */
    jitter: 1,
    durationSeconds: [4, 11],
    size: [0.6, 1],
  },
  blocks: {
    count: 14,
    x: [0, 92],
    y: [0, 92],
    width: [3, 18],
    height: [0.6, 4],
    delaySeconds: 6,
    durationSeconds: [2.4, 6],
  },
  hex: { rows: 26, groups: 8, width: 4 },
  slices: 9,
  /** Digits in the reticle's coordinates and the takeover percentage. */
  coordsWidth: 4,
  percentWidth: 3,
} as const

/** The rogue AI's message windows. */
export const WHISPERS = {
  firstMs: 1400,
  everyMs: 2600,
  lifeMs: 5400,
  max: 3,
  x: [3, 68],
  y: [10, 78],
  idWidth: 3,
} as const

/** The fake system popups that pile up; dismissing one only brings the next. */
export const POPUPS = {
  max: 5,
  everyMs: 2300,
  respawnMs: 420,
  x: [16, 62],
  y: [16, 58],
} as const

/** The simulated allocation run: a bounded grid fills and a gauge climbs, then thrashes. */
export const SWARM = {
  cells: 120,
  cellsPerTick: 3,
  tickMs: 95,
  jitterMs: 140,
  windows: { max: 16, firstMs: 900, everyMs: 300, lifeMs: 3800 },
  x: [2, 72],
  y: [8, 76],
  size: [0.82, 1.18],
  /** Past this share of the grid the run is critical. */
  critical: 0.88,
  /** The gauge reads `floor + share * span`, capped, then thrashes up to `thrashMax`. */
  gauge: { floor: 0.12, span: 0.87, cap: 97, thrashMax: 99, thrashSteps: 4 },
  /** A ceiling invented where the browser reports none, in GiB, and the least it may read. */
  ceilingGiB: [3.6, 7.8],
  minCeilingGiB: 2,
  /** Fake addresses: `base` plus up to `span`. */
  address: { base: 0x40000000, span: 0xbfffffff },
} as const

/** Milliseconds per typed character. */
export const TYPING_MS = { default: 24, agent: 22 } as const

/** When the live agent starts typing, after the warning's entrance. */
export const AGENT_DELAY_MS = 600

/** The trace id: a prefix and this many random bytes. */
export const TRACE_ID = { prefix: 'NW-', bytes: 4 } as const

/** Placeholder brands Chromium adds to its client hints to defeat sniffing. */
export const PLACEHOLDER_BRAND = /not.?a.?brand/i
