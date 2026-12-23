import type { ShelfTheme } from '@cyberpunk/content/collections'
import { artbookMessages } from '@cyberpunk/i18n/messages'

import { CabinetBackdrop } from './arcade/cabinet-backdrop'
import { CartridgeLabel, Instructions } from './arcade/cartridge-card'
import { CartridgeList } from './arcade/cartridge-list'
import { CrtScreen } from './arcade/crt-screen'
import { DaemonReadme, DaemonSignature } from './blackwall/daemon-dossier'
import { DaemonList } from './blackwall/daemon-list'
import { WallBackdrop } from './blackwall/wall-backdrop'
import type { CollectionTheme, SheetLook } from './collection-theme'

const TEXT = artbookMessages.get().collections

/** Every collection sheet is printed in ink. */
const ink = (look: Omit<SheetLook, 'treatment'>): SheetLook => ({ ...look, treatment: 'ink' })

/** Every chapter theme by name; a `Shelf` picks one with `theme`. */
export const COLLECTION_THEMES: Record<ShelfTheme, CollectionTheme> = {
  blackwall: {
    className: 'theme-blackwall',
    titleTone: 'red',
    plateTone: 'dim',
    Backdrop: WallBackdrop,
    Index: DaemonList,
    Overview: DaemonReadme,
    Details: DaemonSignature,
    sheets: {
      index: ink({ ...TEXT.blackwall.sheets.index, edge: 'notched' }),
      about: ink({ ...TEXT.blackwall.sheets.about }),
      play: ink({ ...TEXT.blackwall.sheets.play, edge: 'notched' }),
      overview: ink({ ...TEXT.blackwall.sheets.overview, edge: 'notched' }),
      details: ink({ ...TEXT.blackwall.sheets.details }),
    },
  },
  arcade: {
    className: 'theme-arcade',
    titleTone: 'yellow',
    plateTone: 'color',
    Backdrop: CabinetBackdrop,
    Index: CartridgeList,
    Overview: Instructions,
    Details: CartridgeLabel,
    PlayFrame: CrtScreen,
    sheets: {
      index: ink({ ...TEXT.arcade.sheets.index, edge: 'notched' }),
      about: ink({ ...TEXT.arcade.sheets.about }),
      play: ink({ ...TEXT.arcade.sheets.play, edge: 'notched' }),
      overview: ink({ ...TEXT.arcade.sheets.overview }),
      details: ink({ ...TEXT.arcade.sheets.details }),
    },
  },
}
