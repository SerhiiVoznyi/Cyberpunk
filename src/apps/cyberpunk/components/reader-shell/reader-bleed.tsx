import { useMemo } from 'react'
import { useElementSize } from '@mantine/hooks'

import { BLEED, type BleedTab } from '@cyberpunk/constants/reader-bleed'

type Point = readonly [number, number]

// Tabs are 45-degree trapezoids, so every bend reads as a cut rather than a slope.
const edge = (length: number, tabs: readonly BleedTab[]): Point[] =>
  tabs.flatMap(([at, width, depth]) => {
    const start = at * length
    const ramp = Math.abs(depth)
    return [
      [start, 0],
      [start + ramp, depth],
      [start + ramp + width, depth],
      [start + ramp * 2 + width, 0],
    ]
  })

const rect = (x: number, y: number, width: number, height: number) =>
  `M${x} ${y}h${width}v${height}h${-width}Z`

const round = (value: number) => Math.round(value * 10) / 10

const toPath = (points: readonly Point[]) =>
  points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`)
    .join('') + 'Z'

const buildBleed = (width: number, height: number) => {
  const { topThickness, corner, tip, endSlant, gutter, ticks } = BLEED
  const side = Math.min(gutter.max, Math.max(gutter.min, width * gutter.share)) * gutter.fill
  const notch = -side * BLEED.notch
  const startX = width * BLEED.startX
  const endY = height * BLEED.endY
  const inner = width - side
  const rightTop = topThickness + corner
  const rightBottom = endY - endSlant
  const rightLength = rightBottom - rightTop
  const topRight = inner - corner
  const topLength = topRight - (startX + tip)

  // The right edge scales with the reader's height, so its tabs are laid out per size.
  const rightTabs: readonly BleedTab[] = [
    [0.08, 34, notch],
    [0.27, 14, 4],
    [0.42, rightLength * 0.15, notch],
    [0.64, 10, 5],
    [0.74, 40, 3],
    [0.9, 16, 4],
  ]

  const band = toPath([
    [startX, 0],
    [width, 0],
    [width, endY],
    [inner, rightBottom],
    ...edge(rightLength, rightTabs).map(([s, d]): Point => [inner - d, rightBottom - s]),
    [inner, rightTop],
    [topRight, topThickness],
    ...edge(topLength, BLEED.topTabs).map(([s, d]): Point => [
      topRight - s,
      topThickness + d,
    ]),
    [startX + tip, topThickness],
  ])

  const barcode = (count: number, draw: (index: number) => string) =>
    Array.from({ length: count }, (_, index) => draw(index)).join('')

  const tickPaths = [
    ...BLEED.topTicks.map((at) => {
      const x = round(topRight - at * topLength)
      return barcode(ticks.top, (index) =>
        rect(x - index * ticks.pitch, topThickness + 2, 1, 3),
      )
    }),
    ...BLEED.rightTicks.map((at) => {
      const y = round(rightBottom - at * rightLength)
      return barcode(ticks.right, (index) => rect(inner - 5, y - index * ticks.pitch, 3, 1))
    }),
    barcode(ticks.end, (index) =>
      rect(round(inner - ticks.endInset), round(endY - 3 - index * ticks.endPitch), 5, 3),
    ),
  ].join('')

  return { band, ticks: tickPaths }
}

/** Yellow hazard band hugging the top and right edges of the reader. */
export const ReaderBleed = () => {
  const { ref, width, height } = useElementSize<HTMLSpanElement>()
  const paths = useMemo(
    () => (width && height ? buildBleed(width, height) : null),
    [width, height],
  )

  return (
    <span
      ref={ref}
      className="reader__bleed"
      aria-hidden="true">
      {paths && (
        <svg
          width={width}
          height={height}
          focusable="false">
          <path d={paths.band} />
          <path d={paths.ticks} />
        </svg>
      )}
    </span>
  )
}
