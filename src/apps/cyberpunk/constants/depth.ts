/**
 * Layer depths (`--layer-depth`). Positive is farther: near layers drift with the pointer, far ones
 * against it. Sheets take 0 (front), 1, 2… by their place in the stack.
 */
export const DEPTH = {
  /** Full-bleed background plates, and every plate on phones. */
  backdrop: 3,
  /** A collection theme's decorative plate, between the art and the sheets. */
  themeBackdrop: 2.5,
  /** The side art plate of a split spread. */
  sidePlate: 2,
  /** Netwatch's surveillance layer. */
  surveillance: 1.5,
  /** The display title block, and the profile figure beside it. */
  title: 1,
  /** Flat panels at the front sheet's depth: the phone title row, error and warning panels. */
  panel: 0,
  /** Decals float in front of the front sheet. */
  decal: -1,
} as const
