import './breach-board.sass'

import type { RefObject } from 'react'
import { VisuallyHidden } from '@mantine/core'

import { cssVars } from '@/shared/dom/style'
import { BREACH_COPY } from '@cyberpunk/content/breach'

import { colOf, rowOf } from './breach-rules'
import type { BreachRun } from './breach-run'
import { seconds, statusFor } from './breach-status'

export type BreachBoardControls = {
  canPick: (cell: number) => boolean
  onPick: (cell: number) => void
  onPreview: (code: string) => void
  onRetry: () => void
}

type BreachBoardProps = {
  run: BreachRun
  attempt: number
  timeMs: number
  hurryMs: number
  /** Duration the timer bar drains over; defaults to timeMs. */
  clockMs?: number
  /** Matrix code lit in ice: a preview, or the next code to land. */
  target: string | null
  previewed: string | null
  /** Omit for a display-only board: cells and codes render as spans, with no buttons. */
  controls?: BreachBoardControls
  matrixRef?: RefObject<HTMLDivElement | null>
  retryRef?: RefObject<HTMLButtonElement | null>
}

type CellProps = Pick<BreachBoardProps, 'run' | 'target' | 'controls'> & { cell: number }

const BreachCell = ({ run, cell, target, controls }: CellProps) => {
  const { puzzle, cursor } = run
  const code = puzzle.cells[cell]
  const row = rowOf(puzzle.size, cell)
  const col = colOf(puzzle.size, cell)
  const isPicked = run.picked.includes(cell)
  const isMarked = !isPicked && code === target
  const onLine = run.playing && (cursor.axis === 'row' ? row : col) === cursor.line
  const state = {
    className: 'breach-game__cell',
    'data-line': onLine ? '' : undefined,
    'data-picked': isPicked ? '' : undefined,
    'data-marked': isMarked ? '' : undefined,
  }
  if (!controls) return <span {...state}>{code}</span>
  return (
    <button
      type="button"
      {...state}
      disabled={!controls.canPick(cell)}
      aria-label={`${BREACH_COPY.cell(row + 1, col + 1, code)}${
        isPicked
          ? BREACH_COPY.cellState.picked
          : isMarked
            ? BREACH_COPY.cellState.highlighted
            : ''
      }`}
      onClick={() => controls.onPick(cell)}>
      {code}
    </button>
  )
}

const SequenceReadout = ({
  run,
  previewed,
  controls,
}: Pick<BreachBoardProps, 'run' | 'previewed' | 'controls'>) => {
  const { matched, playing } = run
  return (
    <div className="breach-game__readout">
      <span
        className="breach-game__label"
        aria-hidden="true">
        {BREACH_COPY.sequence}
      </span>
      <ol
        className="breach-game__codes"
        aria-label={BREACH_COPY.sequenceList}>
        {run.puzzle.sequence.map((code, index) => {
          const isCurrent = playing && index === matched
          const state = {
            className: 'breach-game__code',
            'data-matched': index < matched ? '' : undefined,
            'data-current': isCurrent ? '' : undefined,
          }
          return (
            <li key={index}>
              {controls ? (
                <button
                  type="button"
                  {...state}
                  disabled={!playing}
                  aria-pressed={previewed === code}
                  onClick={() => controls.onPreview(code)}>
                  {code}
                  {index < matched && <VisuallyHidden>{BREACH_COPY.landed}</VisuallyHidden>}
                  {isCurrent && <VisuallyHidden>{BREACH_COPY.next}</VisuallyHidden>}
                  <VisuallyHidden>{BREACH_COPY.highlight}</VisuallyHidden>
                </button>
              ) : (
                <span {...state}>{code}</span>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const BufferReadout = ({ run }: { run: BreachRun }) => (
  <div className="breach-game__readout">
    <span
      className="breach-game__label"
      aria-hidden="true">
      {BREACH_COPY.buffer}
    </span>
    <ol
      className="breach-game__codes"
      aria-label={BREACH_COPY.bufferList(run.codes.length, run.puzzle.buffer)}>
      {Array.from({ length: run.puzzle.buffer }, (_, index) => (
        <li
          key={index}
          className="breach-game__slot"
          data-filled={index < run.codes.length ? '' : undefined}>
          {run.codes[index] ?? ''}
        </li>
      ))}
    </ol>
  </div>
)

const BreachTimer = ({ timeMs, attempt }: { timeMs: number; attempt: number }) => (
  <div className="breach-game__timer">
    <span className="breach-game__label">
      {BREACH_COPY.timer} <span aria-hidden="true">//</span> {seconds(timeMs)}{' '}
      {BREACH_COPY.seconds}
    </span>
    <span
      className="breach-game__track"
      aria-hidden="true">
      <span
        key={attempt}
        className="breach-game__bar"
      />
    </span>
  </div>
)

/** The riddle's matrix and readouts. The game drives it with controls; the page-turn breach replays it. */
export const BreachBoard = ({
  run,
  attempt,
  timeMs,
  hurryMs,
  clockMs = timeMs,
  target,
  previewed,
  controls,
  matrixRef,
  retryRef,
}: BreachBoardProps) => (
  <div
    className="breach-game"
    data-phase={run.phase}
    data-hurry={run.hurry ? '' : undefined}
    style={cssVars({ '--breach-size': run.puzzle.size, '--breach-time': `${clockMs}ms` })}>
    <div
      ref={matrixRef}
      className="breach-game__matrix"
      role={controls ? 'group' : undefined}
      aria-label={controls ? BREACH_COPY.matrix : undefined}>
      {run.puzzle.cells.map((_, cell) => (
        <BreachCell
          key={`${attempt}:${cell}`}
          run={run}
          cell={cell}
          target={target}
          controls={controls}
        />
      ))}
    </div>
    <div className="breach-game__panel">
      <SequenceReadout
        run={run}
        previewed={previewed}
        controls={controls}
      />
      <BufferReadout run={run} />
      <BreachTimer
        timeMs={timeMs}
        attempt={attempt}
      />
      <p
        className="breach-game__status"
        role={controls ? 'status' : undefined}>
        {statusFor(run, timeMs, hurryMs)}
      </p>
      {controls && run.phase === 'failed' && (
        <button
          ref={retryRef}
          type="button"
          className="breach-game__retry"
          onClick={controls.onRetry}>
          {BREACH_COPY.retry} <span aria-hidden="true">{BREACH_COPY.retryNote}</span>
        </button>
      )}
      {controls && run.playing && (
        <button
          type="button"
          className="breach-game__regen"
          onClick={controls.onRetry}>
          {BREACH_COPY.regen}
        </button>
      )}
      {run.phase === 'solved' && (
        <p
          className="breach-game__stamp"
          aria-hidden="true">
          {BREACH_COPY.granted}
        </p>
      )}
    </div>
  </div>
)
