import type { ShelfTheme } from '@cyberpunk/content/collections'

import { CabinetBackdrop } from './arcade/cabinet-backdrop'
import { CartridgeLabel, Instructions } from './arcade/cartridge-card'
import { CartridgeList } from './arcade/cartridge-list'
import { CrtScreen } from './arcade/crt-screen'
import { DaemonReadme, DaemonSignature } from './blackwall/daemon-dossier'
import { DaemonList } from './blackwall/daemon-list'
import { WallBackdrop } from './blackwall/wall-backdrop'
import type { CollectionTheme, SheetLook } from './collection-theme'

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
      index: ink({ title: 'Daemons', teaser: 'Every daemon, newest first', edge: 'notched' }),
      about: ink({ title: 'Protocol', teaser: 'What runs behind the wall' }),
      play: ink({ title: 'Run', teaser: 'Execute the daemon', edge: 'notched' }),
      overview: ink({ title: 'Readme', teaser: 'What it does', edge: 'notched' }),
      details: ink({ title: 'Signature', teaser: 'State, RAM, stack, links' }),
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
      index: ink({ title: 'Select game', teaser: 'Press start', edge: 'notched' }),
      about: ink({ title: 'Attract mode', teaser: 'What is in the cabinet' }),
      play: ink({ title: 'Play', teaser: 'Press start', edge: 'notched' }),
      overview: ink({ title: 'Instructions', teaser: 'How to play' }),
      details: ink({ title: 'Cartridge', teaser: 'Status, release, links' }),
    },
  },
}
