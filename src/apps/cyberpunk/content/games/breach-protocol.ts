import { BREACH_GAME } from '@cyberpunk/constants/breach'
import { artbookMessages } from '@cyberpunk/i18n/messages'

import type { CollectionItem } from '../collections'

const { title, summary, tags, facts, source, sections } =
  artbookMessages.get().games.breachProtocol

export const BREACH_PROTOCOL: CollectionItem = {
  slug: 'breach-protocol',
  title,
  summary,
  date: '2026-11-18',
  status: 'playable',
  tags,
  facts: [
    { label: facts.players, value: '1' },
    { label: facts.run, value: facts.runValue(BREACH_GAME.desktop.timeMs / 1000) },
    { label: facts.difficulty, value: facts.difficultyValue },
    { label: facts.controls, value: facts.controlsValue },
  ],
  stack: ['React 19', 'TypeScript'],
  links: [
    {
      label: source,
      href: 'https://github.com/SerhiiVoznyi/Cyberpunk/tree/main/src/apps/cyberpunk/lib/breach',
      icon: 'la-github',
    },
  ],
  sections,
}
