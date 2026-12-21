// Geometry of the yellow hazard band along the reader's top and right edges, in pixels unless a
// value is a fraction of an edge's length.

// Position along the edge (fraction of its length), flat width in px, depth in px.
// Positive depth raises a tab off the band, negative bites a notch into it.
export type BleedTab = readonly [at: number, width: number, depth: number]

export const BLEED = {
  topThickness: 5,
  corner: 12,
  tip: 14,
  endSlant: 26,
  /** The band starts this far along the top edge, and ends this far down the right one. */
  startX: 0.36,
  endY: 0.74,
  /**
   * The right bar is half of `--app-chrome-gutter` (clamp(0.75rem, 3vw, 2.5rem) in
   * styles/variables.sass): this share of the width, within these limits.
   */
  gutter: { share: 0.03, min: 12, max: 40, fill: 0.5 },
  /** Notches on the right edge bite this share of the bar's width. */
  notch: 0.35,
  topTabs: [
    [0.05, 18, 4],
    [0.17, 44, -2],
    [0.31, 10, 5],
    [0.46, 26, 3],
    [0.6, 64, -2],
    [0.76, 12, 4],
    [0.9, 30, 2],
  ] satisfies readonly BleedTab[],
  topTicks: [0.11, 0.39, 0.55, 0.71, 0.84],
  rightTicks: [0.2, 0.6, 0.84],
  /** Barcode ticks: bars per group and their pitch. */
  ticks: { top: 6, right: 5, end: 5, pitch: 3, endPitch: 7, endInset: 14.4 },
} as const
