import './collection-item.sass'

import { Suspense } from 'react'

import { DisplayTitle, MobileHeader, Spread } from '@cyberpunk/components'
import { DEPTH } from '@cyberpunk/constants/depth'
import { type CollectionItem, type Shelf, statusLabel } from '@cyberpunk/content/collections'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { useReader } from '@cyberpunk/lib/reader'
import { Layer, Plate } from '@cyberpunk/lib/sheet-stack'

import type { CollectionTheme } from '../collection-themes/collection-theme'
import { COLLECTION_THEMES } from '../collection-themes/collection-themes'
import { SignalLostPage } from '../signal-lost/signal-lost'
import { ItemPlay } from './collection-item-sections'
import { type ItemPlayer, itemSheets } from './collection-item-sheets'
import { useShelfItem } from './use-shelf-item'

const TEXT = artbookMessages.get().collections

type CollectionItemPageProps = {
  shelf: Shelf<CollectionItem>
  /** Playable items by slug; their pages open on a Play sheet. */
  players?: Record<string, ItemPlayer>
}

const ItemTitle = ({
  kicker,
  title,
  tone,
}: {
  kicker: string
  title: string
  tone: CollectionTheme['titleTone']
}) => (
  <Layer
    depth={DEPTH.title}
    className="collection-item__title">
    <p className="spread-kicker collection-item__kicker">{kicker}</p>
    <DisplayTitle
      lines={[title]}
      size="md"
      tone={tone}
      spreadHeading
    />
  </Layer>
)

/** The detail spread of a collection item; a playable item's run wraps its whole stack. */
export const CollectionItemPage = ({ shelf, players }: CollectionItemPageProps) => {
  const { spread, item, player } = useShelfItem(shelf, players)
  const { isPhone } = useReader()
  if (!spread || !item) return <SignalLostPage />

  const theme = COLLECTION_THEMES[shelf.theme]
  const { Backdrop, Overview, Details, PlayFrame } = theme
  const plate = item.cover ?? shelf.plate
  const kicker = `${spread.label} // ${statusLabel(item.status)}`
  const itemProps = { item, spread, player }
  const play = player && <ItemPlay player={player} />
  const bodies = {
    play: PlayFrame ? <PlayFrame>{play}</PlayFrame> : play,
    overview: <Overview {...itemProps} />,
    details: <Details {...itemProps} />,
  }
  const header = (
    <MobileHeader
      lines={[item.title]}
      kicker={kicker}
      clamp={2}
    />
  )
  const loadingTitle = isPhone ? (
    header
  ) : (
    <ItemTitle
      kicker={`${spread.label} // ${TEXT.loading}`}
      title={item.title}
      tone={theme.titleTone}
    />
  )

  return (
    <Spread
      kind="split"
      block="collection-item"
      className={theme.className}
      wrap={
        player
          ? (content) => (
              <Suspense fallback={loadingTitle}>
                <player.Session>{content}</player.Session>
              </Suspense>
            )
          : undefined
      }
      sheets={{
        label: TEXT.sheetsLabel(item.title),
        items: itemSheets(Boolean(player), theme.sheets).map((meta) => ({
          meta,
          body: bodies[meta.id],
        })),
      }}
      desktop={{
        layers: (
          <>
            <Plate
              src={plate}
              depth={DEPTH.sidePlate}
              region="right"
              glitch
            />
            <Backdrop />
          </>
        ),
        title: (
          <ItemTitle
            kicker={kicker}
            title={item.title}
            tone={theme.titleTone}
          />
        ),
        stack: { region: 'left', scrollDepth: !player },
      }}
      phone={{
        layers: (
          <>
            <Plate
              src={plate}
              depth={DEPTH.backdrop}
              tone={theme.plateTone}
            />
            <Backdrop />
          </>
        ),
        title: header,
        stack: { scrollDepth: !player },
      }}
    />
  )
}
