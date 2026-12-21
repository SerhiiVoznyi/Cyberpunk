import { cx } from '@/shared/dom/style'
import { BOARD, LABELS } from '@cyberpunk/constants/map'

import { BOARD_STUBS } from './map-stubs'
import { MAP_TRACES } from './map-wires'

const PAD_HALF = LABELS.padSize / 2

/** The board's wiring: loose stubs, then every trace, lit around the aimed perk. */
export const SkillTreeCircuit = ({
  aimed,
  visited,
}: {
  aimed: string | null
  visited: ReadonlySet<string>
}) => (
  <svg
    className="skill-tree__circuit"
    viewBox={`0 0 ${BOARD.width} ${BOARD.height}`}
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false">
    <g className="skill-tree__stubs">
      {BOARD_STUBS.map((stub, index) => (
        <g key={index}>
          <path
            className="skill-tree__stub"
            d={stub.d}
          />
          <rect
            className="skill-tree__pad"
            x={stub.pad[0] - PAD_HALF}
            y={stub.pad[1] - PAD_HALF}
            width={LABELS.padSize}
            height={LABELS.padSize}
          />
          {stub.label && (
            <text
              className="skill-tree__trace-label"
              x={stub.pad[0] + LABELS.labelGap}
              y={stub.pad[1] + PAD_HALF}>
              {stub.label}
            </text>
          )}
        </g>
      ))}
    </g>
    {MAP_TRACES.map((trace) => {
      const lit =
        aimed !== null && trace.live && (trace.from === aimed || trace.to === aimed)
      return (
        <g
          key={`${trace.from}-${trace.to}`}
          className={cx(
            'skill-tree__trace',
            !trace.live && 'skill-tree__trace--dead',
            trace.live && visited.has(trace.to) && 'skill-tree__trace--powered',
            lit && 'skill-tree__trace--lit',
          )}>
          {trace.strands.map((d, index) => (
            <path
              key={index}
              className={cx(
                'skill-tree__strand',
                index === (trace.strands.length - 1) / 2 && 'skill-tree__strand--core',
              )}
              d={d}
            />
          ))}
        </g>
      )
    })}
  </svg>
)
