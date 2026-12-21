// The Map's circuit board, in board units (the plate is 1200 × 500). The layout in
// pages/map/map-layout.ts derives every tile, wire and stub from these, and the board's snapshot
// test pins the result: changing a number moves the board.

type Point = readonly [number, number]

const ROW_MIN = 96
const ROW_STEP = 104

export const BOARD = {
  width: 1200,
  height: 500,
  /** Perk tiles are square, this many units across. */
  perkSize: 62,
  /** The Map's own perk, at the left. */
  root: [96, 252] satisfies Point,
  /** The column chapters sit in, and the one the Archive's entries and free cells use. */
  chapterX: 276,
  entryX: 472,
  rowStep: ROW_STEP,
  rowMin: ROW_MIN,
  rowMax: 408,
  /** Tile centres sit on this grid so bundles meet the connector pins squarely. */
  grid: 4,
} as const

/** The `n`th row of the board, from the top. */
export const boardRow = (n: number) => ROW_MIN + n * ROW_STEP

/** Open cells for sockets, and how they find a parent. */
export const SOCKETS = {
  /** The Netwatch trap's cell, and a spare dead socket. */
  trapCell: [616, 96] satisfies Point,
  spareCell: [616, 200] satisfies Point,
  /** A socket needs this much room around it, and a parent at least this far to its left. */
  clearance: 90,
  leftOffset: 60,
  /** How much horizontal distance counts against a candidate parent, next to vertical. */
  distanceWeight: 0.3,
  /** Socket codes count up from here in this step. */
  codeBase: 0x0a10,
  codeStep: 0x37,
} as const

/** The exit plug: a smaller tile under the root, clear of its wire fan. */
export const JACK = { y: 412, size: 44, code: 'JCK_OUT' } as const

/** Wire bundles between tiles. */
export const WIRES = {
  chamfer: 10,
  strandGap: 3.5,
  /** Wires leave and enter this far outside a tile's edge. */
  pinOffset: 6,
  liveStrands: [-1, 0, 1],
  deadStrands: [-0.5, 0.5],
  /** Per sibling away from the middle: how far a bundle's bend moves, and its start spreads. */
  laneStep: 14,
  spreadStep: 12,
} as const

/** Loose bus lines running off the tiles toward the board edges. */
export const STUBS = {
  seed: 2077,
  /** The root's fan of lanes off its left edge. */
  rootLanes: {
    count: 4,
    top: 18,
    step: 12,
    bendInset: 14,
    bendStep: 8,
    turn: 12,
    drop: 18,
    dropStep: 24,
  },
  /** How far a stub keeps clear of outer lanes, and of tiles stacked in its column. */
  laneClearance: 10,
  columnWidth: 40,
  columnReach: 150,
  sideReach: 42,
  /** A stub's start inset, its first run, its drop and its turn. */
  inset: 12,
  rise: 22,
  drop: [10, 10],
  run: [22, 34],
  turn: 6,
  pad: 4,
  /** Hex digits in a stub's `CN_` label. */
  labelWidth: 4,
} as const

/** Map labels: perk codes and the SVG pad and label offsets. */
export const LABELS = {
  perkCodeWidth: 4,
  padSize: 5,
  labelGap: 5,
} as const

export type BackdropWave = {
  tone: 'cyan' | 'violet' | 'yellow' | 'red'
  y: number
  /** Amplitude and whole cycles per board width of each harmonic, so two widths tile seamlessly. */
  harmonics: readonly (readonly [number, number, number])[]
  /** Seconds for one board width of drift; negative drifts right. */
  drift: number
  glow?: boolean
  breathe?: boolean
}

/** The signal waves drifting behind the board. */
export const BACKDROP = {
  waves: [
    {
      tone: 'cyan',
      y: 150,
      harmonics: [
        [26, 2, 0],
        [9, 7, 1.2],
        [3, 19, 0.4],
      ],
      drift: 24,
      glow: true,
      breathe: true,
    },
    {
      tone: 'violet',
      y: 205,
      harmonics: [
        [34, 1, 2.1],
        [12, 5, 0.3],
      ],
      drift: -38,
    },
    {
      tone: 'cyan',
      y: 265,
      harmonics: [
        [18, 3, 1.7],
        [7, 11, 2.6],
        [2, 29, 0],
      ],
      drift: 16,
    },
    {
      tone: 'yellow',
      y: 320,
      harmonics: [
        [22, 2, 4.2],
        [6, 9, 1.1],
      ],
      drift: -30,
      breathe: true,
    },
    {
      tone: 'violet',
      y: 380,
      harmonics: [
        [28, 1, 0.9],
        [10, 4, 3.3],
        [3, 17, 1.9],
      ],
      drift: 44,
    },
    {
      tone: 'red',
      y: 430,
      harmonics: [
        [12, 3, 2.4],
        [5, 13, 0.7],
      ],
      drift: -20,
    },
  ] satisfies readonly BackdropWave[],
  /** Units between path points. */
  step: 6,
  /** The envelope that swells each wave into packets: base plus swing. */
  envelope: [0.65, 0.35],
  /** Glitch blocks: left, top, width and height in percent, and tone. */
  blocks: [
    [8, 22, 7, 1.6, 'cyan'],
    [41, 64, 12, 1.1, 'yellow'],
    [57, 13, 5, 2.4, 'red'],
    [22, 81, 9, 1.4, 'cyan'],
    [73, 47, 14, 1.8, 'cyan'],
    [86, 72, 6, 1.2, 'yellow'],
  ] satisfies readonly (readonly [number, number, number, number, string])[],
  /** Seconds between the glitch blocks' animation starts. */
  blockDelaySeconds: 1.37,
} as const

/** The Map plate's crop, so the netrunner stays in view beside the board. */
export const MAP_PLATE_FOCUS = 'right center'
