/** A number in [min, max) from `Math.random`, for effects that need no repeatable sequence. */
export const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

/** An uppercase hex number below 16^width from `Math.random`, zero-padded to `width` digits. */
export const randomHex = (width: number) =>
  Math.floor(Math.random() * (16 ** width - 1))
    .toString(16)
    .toUpperCase()
    .padStart(width, '0')
