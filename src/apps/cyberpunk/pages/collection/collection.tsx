import './collection.sass'

import { DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { DEPTH } from '@cyberpunk/constants/depth'
import { countOf, type Shelf } from '@cyberpunk/content/collections'
import { spreadById } from '@cyberpunk/content/spreads'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import { COLLECTION_THEMES } from '../collection-themes/collection-themes'
import { SignalLostPage } from '../signal-lost/signal-lost'
import { CollectionAbout } from './collection-sections'
import { collectionSheets } from './collection-sheets'

/** The list spread of a collection chapter, dressed in the chapter's theme. */
export const CollectionPage = ({ shelf }: { shelf: Shelf }) => {
  const spread = spreadById(shelf.spreadId)
  if (!spread) return <SignalLostPage />

  const theme = COLLECTION_THEMES[shelf.theme]
  const sheets = collectionSheets(theme.sheets)
  const { Backdrop, Index } = theme
  const layers = (
    <>
      <Plate
        src={shelf.plate}
        depth={DEPTH.backdrop}
        tone={theme.plateTone}
      />
      <Backdrop />
    </>
  )

  return (
    <Spread
      kind="paper"
      block="collection"
      className={theme.className}
      sheets={{
        label: artbookMessages.get().collections.sheetsLabel(spread.label),
        items: [
          {
            meta: sheets.index,
            body: (
              <Index
                shelf={shelf}
                spread={spread}
              />
            ),
            aside: <>{countOf(shelf)}</>,
          },
          {
            meta: sheets.about,
            body: (
              <CollectionAbout
                shelf={shelf}
                spread={spread}
              />
            ),
          },
        ],
      }}
      desktop={{
        layers,
        title: (
          <Layer
            depth={DEPTH.title}
            className="collection__title">
            <DisplayTitle
              lines={[spread.label]}
              size="lg"
              tone={theme.titleTone}
              spreadHeading
            />
            <p className="spread-kicker collection__kicker">{shelf.kicker}</p>
          </Layer>
        ),
        stack: { className: 'collection__stack' },
      }}
      phone={{
        layers,
        title: (
          <MobileHeader
            lines={[spread.label]}
            kicker={countOf(shelf)}
          />
        ),
      }}
    />
  )
}
