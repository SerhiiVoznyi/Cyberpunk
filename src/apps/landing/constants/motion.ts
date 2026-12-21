/** Entrances start once a group is this far inside the bottom of the viewport. */
export const ENTRANCE_ROOT_MARGIN = '0px 0px -12% 0px'

/** A thin band across the middle of the viewport: the section crossing it is the current one. */
export const ACTIVE_SECTION_BAND = '-45% 0px -50% 0px'

/** Past this many pixels the header lifts off the page (border and shadow). */
export const HEADER_SCROLLED_AFTER_PX = 8

/** Pages without a back-to-top anchor show the button after this share of a viewport. */
export const BACK_TO_TOP_FALLBACK_RATIO = 0.75

/** How long the proof metrics take to count up. */
export const COUNT_UP_MS = 1200

/** Share of the remaining distance the hero's pointer parallax covers per frame. */
export const PARALLAX_EASE = 0.12

/** Below this distance the eased pointer counts as settled and the frames stop. */
export const PARALLAX_SETTLE = 0.001

/** A "copied" confirmation is transient; a failure stays until the next attempt. */
export const COPY_DONE_RESET_MS = 3000

/** How long a first-time visitor reads the page before the theme callout appears. */
export const THEME_HINT_DELAY_MS = 4000

export const DRAWER_TRANSITION_MS = 220

/** A metric's prefix, its first number (with decimals) and the rest: "~30%", "?40%", "99.9%+". */
export const METRIC_PATTERN = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/
