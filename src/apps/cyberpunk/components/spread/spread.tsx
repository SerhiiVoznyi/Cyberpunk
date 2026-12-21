import type { ReactNode } from 'react'

import { cx } from '@/shared/dom/style'
import { useReader } from '@cyberpunk/lib/reader'
import {
  type SceneKind,
  Sheet,
  type SheetMeta,
  SheetScene,
  SheetStack,
  type SheetStackProps,
  SheetStackProvider,
} from '@cyberpunk/lib/sheet-stack'

import { BackToMap } from '../back-to-map/back-to-map'

export type SpreadSheet = {
  meta: SheetMeta
  body: ReactNode
  /** A front-state readout beside the title; phone layouts leave it out. */
  aside?: ReactNode
}

type SpreadLayout = {
  /** Plates, decals and backdrops, behind everything else. */
  layers?: ReactNode
  /** The spread's `h1`: a title layer on desktop, the `MobileHeader` on phones. */
  title: ReactNode
  stack?: Omit<SheetStackProps, 'label' | 'children'>
}

type SpreadProps = {
  kind: SceneKind
  /** The scene's block class; phones add `<block>-m`. */
  block: string
  /** More scene classes, such as a collection theme's. */
  className?: string
  /** The sheets, front to back; omit for a spread without a stack. */
  sheets?: { label: string; items: readonly SpreadSheet[] }
  desktop: SpreadLayout & {
    /** Flat UI over the scene; `Back to map` unless set, `null` for none. */
    overlay?: ReactNode
  }
  phone: SpreadLayout
  /** Wraps the title and the stack, for state that must outlive stacked sheets. */
  wrap?: (content: ReactNode) => ReactNode
}

/**
 * One spread in either layout: desktop or phone, chosen by the reader. Both share the scene, the
 * sheets and their bodies; each brings its own art, title and stack placement. Switching layouts
 * remounts the scene, as switching pages would.
 */
export const Spread = ({
  kind,
  block,
  className,
  sheets,
  desktop,
  phone,
  wrap = (content) => content,
}: SpreadProps) => {
  const { isPhone } = useReader()
  const layout = isPhone ? phone : desktop
  const overlay = isPhone
    ? undefined
    : desktop.overlay === undefined
      ? <BackToMap className="spread-back" />
      : desktop.overlay

  // The provider renders no markup, so layers inside it (the Map's board) can follow the stack.
  return (
    <SheetScene
      key={isPhone ? 'phone' : 'desktop'}
      kind={kind}
      className={cx(block, isPhone && `${block}-m`, className)}
      overlay={overlay ?? undefined}>
      {sheets ? (
        <SheetStackProvider initialOrder={sheets.items.map(({ meta }) => meta.id)}>
          {layout.layers}
          {wrap(
            <>
              {layout.title}
              <SheetStack
                label={sheets.label}
                {...layout.stack}>
                {sheets.items.map(({ meta, body, aside }) => (
                  <Sheet
                    key={meta.id}
                    {...meta}
                    aside={isPhone ? undefined : aside}>
                    {body}
                  </Sheet>
                ))}
              </SheetStack>
            </>,
          )}
        </SheetStackProvider>
      ) : (
        <>
          {layout.layers}
          {wrap(layout.title)}
        </>
      )}
    </SheetScene>
  )
}
