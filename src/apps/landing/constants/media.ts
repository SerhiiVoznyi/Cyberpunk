// Breakpoints the components read in script; the matching .sass files repeat these widths.

/** The header swaps its links for the phone menu. */
export const HEADER_MENU_QUERY = '(max-width: 767px)'

/** The services cards sit in a row (a horizontal tablist) instead of a stack. */
export const SERVICES_ROW_QUERY = '(min-width: 768px)'

/** The "try a theme" callout docks at the bottom of the screen. */
export const THEME_HINT_DOCKED_QUERY = '(max-width: 639px)'

/** The Appearance dialog fills the screen. */
export const DIALOG_FULL_SCREEN_QUERY = '(max-width: 480px)'

/** Devices that hover with a precise pointer; the hero follows the pointer only there. */
export const HOVER_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
