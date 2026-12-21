/** Wheel past the end of a sheet's scroll: how far, how often, and how long momentum is ignored. */
export const SCROLL_DEPTH = {
  threshold: 140,
  cooldownMs: 700,
  // Trackpad momentum keeps emitting wheel events after an inner scroller hits its end;
  // a fresh gesture is required before the stack itself moves.
  momentumGraceMs: 450,
} as const

/** A sideways touch swipe across the stack. */
export const SWIPE_DEPTH = {
  distance: 50,
  // A swipe must be clearly sideways, so a vertical scroll that drifts never flips the sheet.
  dominance: 1.5,
  /** The click the lifted finger lands right after a swipe is swallowed for this long. */
  clickGraceMs: 400,
} as const

/** Pixels a press must travel before it pans the zoomed stage instead of clicking. */
export const PAN_THRESHOLD = 5
