// Media queries the reader reads in script; components/reader-shell/reader-shell.sass repeats
// the single-view one, so change both together.

/** A 2.4:1 spread letterboxes into a sliver on narrow or tall viewports, so those read one page. */
export const SINGLE_VIEW_QUERY = '(max-width: 900px), (max-aspect-ratio: 5/4)'

/** Phone portrait: every route renders its phone layout and the chrome moves into a drawer. */
export const PHONE_QUERY = '(max-width: 500px) and (orientation: portrait)'
