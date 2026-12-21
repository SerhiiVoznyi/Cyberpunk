/** Reader zoom: 1x to 2.5x in half steps; phones always read at 1x. */
export const ZOOM = { min: 1, max: 2.5, step: 0.5 } as const

export const SOUNDTRACK_VOLUME = 0.35

// Browsers only allow audible playback after one of these, so a blocked autoplay waits for it.
export const AUTOPLAY_GESTURES = ['click', 'keydown', 'touchend'] as const
