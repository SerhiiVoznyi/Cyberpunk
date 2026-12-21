import { Fragment } from 'react'

import { CODENAME_EXTENSION } from '@cyberpunk/constants/collections'
import { formatPostDate } from '@cyberpunk/services'

import { ItemManual } from '../../collection-item/collection-item-sections'
import type { ThemeItemProps } from '../collection-theme'
import { ItemChipRows, ItemSections } from '../item-parts'
import { codenameOf, spreadPosition } from '../theme-helpers'

/** The instruction card glued inside the cabinet: what the game is and how to play it. */
export const Instructions = ({ item, player }: ThemeItemProps) => (
  <div className="cartridge-card">
    <p className="sheet-text sheet-text--lead">{item.summary}</p>
    {player?.Manual && (
      <section className="cartridge-card__section">
        <h3 className="cartridge-card__heading">How to play</h3>
        <ItemManual player={player} />
      </section>
    )}
    <ItemSections
      item={item}
      block="cartridge-card"
    />
  </div>
)

/** The cartridge label: code, status, release, stack, then the links to continue with. */
export const CartridgeLabel = ({ item, spread }: ThemeItemProps) => (
  <div className="cartridge-card">
    <dl className="cartridge-card__rows">
      <dt>Cartridge</dt>
      <dd className="cartridge-card__mono">{codenameOf(item, CODENAME_EXTENSION.arcade)}</dd>
      <dt>Status</dt>
      <dd>
        <span className="cartridge__badge cartridge__badge--status">{item.status}</span>
      </dd>
      {item.facts?.map((fact) => (
        <Fragment key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </Fragment>
      ))}
      <dt>Release</dt>
      <dd>
        <time dateTime={item.date}>{formatPostDate(item.date)}</time>
      </dd>
      <dt>Spread</dt>
      <dd>{spreadPosition(spread)}</dd>
      <ItemChipRows
        item={item}
        stackLabel="Built with"
        tagsLabel="Genre"
      />
    </dl>
    {item.links.length > 0 && (
      <ul className="cartridge-card__links">
        {item.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="cartridge-card__continue"
              target="_blank"
              rel="noreferrer">
              <i
                className={`las ${link.icon ?? 'la-gamepad'}`}
                aria-hidden="true"
              />
              Continue? <span aria-hidden="true">//</span> {link.label}
            </a>
          </li>
        ))}
      </ul>
    )}
  </div>
)
