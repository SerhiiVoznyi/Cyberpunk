/** The page turn: the outgoing spread turns away, the first-visit breach plays, the new one turns in. */
export const TURN = {
  exitMs: 280,
  breachMs: 1800,
  enterMs: 420,
  /** Under reduced motion the turn is a short fade in. */
  reducedEnterMs: 160,
} as const

/** Share of the breach window before the overlay's first pick and by its last one. */
export const BREACH_REPLAY = { firstPick: 0.15, lastPick: 0.72 } as const

/** How long the soundtrack's off switch is highlighted after it starts on its own. */
export const SOUNDTRACK_HINT_MS = 20_000

/** How long an armed start-over waits for its confirming press, and how long "cleared" shows. */
export const RESET_HOLD_MS = 4000

export const SEARCH_DEBOUNCE_MS = 250

export const TOOLTIP_DELAY_MS = 120

/** Delay between list rows entering, per row. */
export const LIST_STAGGER_MS = 90
