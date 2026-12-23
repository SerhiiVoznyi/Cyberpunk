import { Link } from 'react-router-dom'

import {
  CODENAME_EXTENSION,
  HI_SCORE,
  SCREEN_SPRITES,
} from '@cyberpunk/constants/collections'
import { type CollectionItem, statusLabel } from '@cyberpunk/content/collections'
import { childPath, type SpreadMeta } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatPostDate, pad2 } from '@cyberpunk/services'

import type { ThemeListProps } from '../collection-theme'
import { codenameOf } from '../theme-helpers'
import { PixelSprite } from './pixel-sprite'

const TEXT = artbookMessages.get().collections.arcade

// A stable, silly hi-score per cartridge, so every card has a number to beat.
const hiScoreOf = (slug: string) => {
  let hash: number = HI_SCORE.seed
  for (const char of slug)
    hash = (hash * HI_SCORE.multiplier + char.charCodeAt(0)) % 10 ** HI_SCORE.digits
  return String(hash).padStart(HI_SCORE.digits, '0')
}

const CartridgeCard = ({
  item,
  index,
  spread,
}: {
  item: CollectionItem
  index: number
  spread: SpreadMeta
}) => (
  <li className="cartridge">
    <article className="cartridge__card">
      <div
        className="cartridge__screen"
        aria-hidden="true">
        <span className="cartridge__slot">{TEXT.slot(pad2(index + 1))}</span>
        <PixelSprite
          name={SCREEN_SPRITES[index % SCREEN_SPRITES.length]}
          className="cartridge__sprite"
        />
        <span className="cartridge__ribbon">{statusLabel(item.status)}</span>
        <span className="cartridge__code">{codenameOf(item, CODENAME_EXTENSION.arcade)}</span>
      </div>
      <div className="cartridge__body">
        <h3 className="cartridge__title">
          <Link
            to={childPath(spread, item.slug)}
            className="cartridge__link">
            {item.title}
          </Link>
        </h3>
        {item.tags.length > 0 && (
          <ul
            className="cartridge__tags"
            aria-label={TEXT.genre}>
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <p className="cartridge__summary">{item.summary}</p>
        <dl className="cartridge__facts">
          {item.facts?.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt>{TEXT.released}</dt>
            <dd>
              <time dateTime={item.date}>{formatPostDate(item.date)}</time>
            </dd>
          </div>
          <div>
            <dt>{TEXT.hiScore}</dt>
            <dd>{hiScoreOf(item.slug)} · SV</dd>
          </div>
        </dl>
      </div>
      <span
        className="cartridge__start"
        aria-hidden="true">
        {TEXT.pressStart}
      </span>
    </article>
  </li>
)

// The next free slot on the shelf, so a short list still reads as a cabinet with room to grow.
const EmptySlot = ({ index }: { index: number }) => (
  <li className="cartridge cartridge--empty">
    <div className="cartridge__card">
      <div
        className="cartridge__screen"
        aria-hidden="true">
        <span className="cartridge__slot">{TEXT.slot(pad2(index + 1))}</span>
        <span className="cartridge__insert">{TEXT.insertCartridge}</span>
      </div>
      <div className="cartridge__body">
        <p className="cartridge__title">{TEXT.comingSoon}</p>
        <p className="cartridge__summary">
          {TEXT.comingSoonText}
        </p>
      </div>
    </div>
  </li>
)

/** Attract mode: every game as a cartridge card on the shelf, plus the next empty slot. */
export const CartridgeList = ({ shelf, spread }: ThemeListProps) =>
  shelf.items.length === 0 ? (
    <p className="sheet-text">{shelf.empty}</p>
  ) : (
    <ol className="cartridge-list">
      {shelf.items.map((item, index) => (
        <CartridgeCard
          key={item.slug}
          item={item}
          index={index}
          spread={spread}
        />
      ))}
      <EmptySlot index={shelf.items.length} />
    </ol>
  )
