import { lazy } from 'react'

import type { ItemPlayer } from '../collection-item/collection-item-sheets'

const breachProtocol = () => import('./breach-protocol/breach-protocol-game')

type BreachProtocolModule = Awaited<ReturnType<typeof breachProtocol>>

/** One named export of the Breach Protocol module, loaded with its first use. */
const fromBreachProtocol = <K extends keyof BreachProtocolModule>(name: K) =>
  lazy(() => breachProtocol().then((module) => ({ default: module[name] })))

/** The playable part of each game, by slug, loaded only when its page opens. */
export const GAME_PLAYERS: Record<string, ItemPlayer> = {
  'breach-protocol': {
    Session: fromBreachProtocol('BreachProtocolSession'),
    Play: fromBreachProtocol('BreachProtocolPlay'),
    Manual: fromBreachProtocol('BreachProtocolManual'),
  },
}
