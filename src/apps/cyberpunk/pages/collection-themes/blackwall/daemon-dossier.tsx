import { CODENAME_EXTENSION, RAM_SLOTS } from '@cyberpunk/constants/collections'
import { CHROME } from '@cyberpunk/content/chrome'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { formatPostDate } from '@cyberpunk/services'

import type { ThemeItemProps } from '../collection-theme'
import { ItemChipRows, ItemSections } from '../item-parts'
import { codenameOf, spreadPosition } from '../theme-helpers'
import { daemonState, ramCost } from './daemon'
import { RamBar } from './daemon-list'

const TEXT = artbookMessages.get().collections.blackwall

const EXTENSION = CODENAME_EXTENSION.blackwall

/** The daemon's readme: what it does, one `// SECTION` block per part. */
export const DaemonReadme = ({ item }: ThemeItemProps) => (
  <div className="dossier">
    <p className="dossier__boot">
      <span aria-hidden="true">&gt; </span>cat {codenameOf(item, EXTENSION).toLowerCase()}
      /README
    </p>
    <p className="sheet-text sheet-text--lead">{item.summary}</p>
    <ItemSections
      item={item}
      block="dossier"
      prefix="// "
    />
  </div>
)

/** The daemon's signature: state, cost, build, then the links that execute it. */
export const DaemonSignature = ({ item, spread }: ThemeItemProps) => {
  const cost = ramCost(item)

  return (
    <div className="dossier">
      <dl className="dossier__rows">
        <dt>{TEXT.daemon}</dt>
        <dd className="dossier__mono">{codenameOf(item, EXTENSION)}</dd>
        <dt>{TEXT.state}</dt>
        <dd>
          <span className="daemon__state">{daemonState(item.status)}</span>
        </dd>
        <dt>RAM</dt>
        <dd className="dossier__ram">
          <RamBar cost={cost} />
          <span aria-hidden="true">
            {cost}/{RAM_SLOTS}
          </span>
        </dd>
        <dt>{TEXT.compiled}</dt>
        <dd>
          <time dateTime={item.date}>{formatPostDate(item.date)}</time>
        </dd>
        <dt>{CHROME.spread}</dt>
        <dd>{spreadPosition(spread)}</dd>
        <ItemChipRows
          item={item}
          stackLabel={TEXT.runtime}
          tagsLabel={artbookMessages.get().labels.tags}
        />
      </dl>
      {item.links.length > 0 && (
        <ul className="dossier__links">
          {item.links.map((link) => (
            <li key={link.href}>
              {link.download ? (
                <a
                  href={link.href}
                  className="dossier__execute"
                  download>
                  <i
                    className={`las ${link.icon ?? 'la-download'}`}
                    aria-hidden="true"
                  />
                  {TEXT.download} <span aria-hidden="true">//</span> {link.label}
                </a>
              ) : (
                <a
                  href={link.href}
                  className="dossier__execute"
                  target="_blank"
                  rel="noreferrer">
                  <i
                    className={`las ${link.icon ?? 'la-terminal'}`}
                    aria-hidden="true"
                  />
                  {TEXT.execute} <span aria-hidden="true">//</span> {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
