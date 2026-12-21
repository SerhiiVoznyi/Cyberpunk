import { Sticker } from '@cyberpunk/components'
import { useDecorated } from '@cyberpunk/lib/reader'

import type { ThemeListProps } from '../collection-themes/collection-theme'

export const CollectionAbout = ({ shelf, spread }: ThemeListProps) => {
  const decorated = useDecorated()
  return (
    <>
      {decorated && spread.perk?.sticker && (
        <Sticker
          src={spread.perk.sticker}
          rotate={6}
          size="lg"
        />
      )}
      {shelf.about.map((paragraph, index) => (
        <p
          key={paragraph}
          className={index === 0 ? 'sheet-text sheet-text--lead' : 'sheet-text'}>
          {paragraph}
        </p>
      ))}
    </>
  )
}
