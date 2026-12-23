import { PLATES } from '@cyberpunk/constants/assets'
import { artbookMessages } from '@cyberpunk/i18n/messages'

import { byNewest, type Shelf } from '../collections'
import { BREACH_PROTOCOL } from './breach-protocol'

const { count, kicker, about, empty } = artbookMessages.get().games

/**
 * Every game, newest first. Add one file per game and list it here; a playable game also needs
 * its component in `GAME_PLAYERS` (`src/apps/cyberpunk/pages/games/game-players.ts`).
 */
export const GAMES = byNewest([BREACH_PROTOCOL])

export const GAMES_SHELF: Shelf = {
  spreadId: 'games',
  theme: 'arcade',
  items: GAMES,
  count,
  kicker,
  plate: PLATES.arcade,
  about,
  empty,
}
