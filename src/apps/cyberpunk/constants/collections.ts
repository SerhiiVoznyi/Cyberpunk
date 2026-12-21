/** RAM slots in a Blackwall daemon's cost readout; a daemon costs one per technology in its stack. */
export const RAM_SLOTS = 8

/** Codename extensions per theme: `VIDEO_DOWNLOADER.dmn`, `BREACH_PROTOCOL.cart`. */
export const CODENAME_EXTENSION = { blackwall: 'dmn', arcade: 'cart' } as const

/** A stable, silly hi-score per cartridge: a string hash kept to `digits` digits. */
export const HI_SCORE = { seed: 7, multiplier: 31, digits: 6 } as const

/** Pixel art as rows of `#` (lit) and `.` (empty); drawn in `currentColor`. */
export const SPRITES = {
  invader: [
    '..#.....#..',
    '...#...#...',
    '..#######..',
    '.##.###.##.',
    '###########',
    '#.#######.#',
    '#.#.....#.#',
    '...##.##...',
  ],
  ghost: [
    '...####...',
    '.########.',
    '##..##..##',
    '##..##..##',
    '##########',
    '##########',
    '##########',
    '#.##..##.#',
  ],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  coin: ['..###..', '.#...#.', '#..#..#', '#..#..#', '#..#..#', '.#...#.', '..###..'],
} as const

export type SpriteName = keyof typeof SPRITES

/** The sprites cartridge screens cycle through, slot by slot. */
export const SCREEN_SPRITES: readonly SpriteName[] = ['invader', 'ghost', 'heart', 'coin']
