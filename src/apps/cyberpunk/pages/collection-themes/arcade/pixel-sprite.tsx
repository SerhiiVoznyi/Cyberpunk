import { cx } from '@/shared/dom/style'
import { type SpriteName, SPRITES } from '@cyberpunk/constants/collections'

/** A decorative pixel sprite; the caller hides it from assistive tech with its wrapper. */
export const PixelSprite = ({
  name,
  className,
}: {
  name: SpriteName
  className?: string
}) => {
  const rows = SPRITES[name]
  const width = rows[0].length

  return (
    <svg
      className={cx('pixel-sprite', `pixel-sprite--${name}`, className)}
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      focusable="false">
      {rows.flatMap((row, y) =>
        [...row].map((pixel, x) =>
          pixel === '#' ? (
            <rect
              key={`${x}:${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill="currentColor"
            />
          ) : null,
        ),
      )}
    </svg>
  )
}
