import './map-backdrop.sass'

import { memo } from 'react'

import { BACKDROP, type BackdropWave, BOARD } from '@cyberpunk/constants/map'

// Each harmonic completes a whole number of cycles across the board, and an envelope with the same
// period swells the signal into packets, so the path drawn over two board widths loops cleanly.
const wavePath = ({ y, harmonics }: BackdropWave) => {
  const [base, swing] = BACKDROP.envelope
  let d = ''
  for (let x = 0; x <= BOARD.width * 2; x += BACKDROP.step) {
    const phase = (x / BOARD.width) * Math.PI * 2
    const envelope = base + swing * Math.sin(phase * 2 + y)
    const offset = harmonics.reduce(
      (sum, [amplitude, cycles, shift]) =>
        sum + amplitude * Math.sin(phase * cycles + shift),
      0,
    )
    d += `${x === 0 ? 'M' : 'L'}${x} ${Math.round((y + offset * envelope) * 10) / 10}`
  }
  return d
}

const PATHS = BACKDROP.waves.map((wave: BackdropWave) => ({ wave, d: wavePath(wave) }))

const WaveSet = ({ variant }: { variant?: 'red' | 'cyan' }) => (
  <svg
    className={`map-backdrop__waves${variant ? ` map-backdrop__waves--${variant}` : ''}`}
    viewBox={`0 0 ${BOARD.width} ${BOARD.height}`}
    preserveAspectRatio="none"
    focusable="false">
    {PATHS.map(({ wave, d }, index) => (
      <g
        key={index}
        className="map-backdrop__drift"
        style={{
          animationDuration: `${Math.abs(wave.drift)}s`,
          animationDirection: wave.drift < 0 ? 'reverse' : 'normal',
        }}>
        <g className={wave.breathe ? 'map-backdrop__breathe' : undefined}>
          {wave.glow && !variant && (
            <path
              className="map-backdrop__wave-glow"
              d={d}
            />
          )}
          <path
            className={`map-backdrop__wave map-backdrop__wave--${wave.tone}`}
            d={d}
          />
        </g>
      </g>
    ))}
  </svg>
)

const Backdrop = () => (
  <div
    className="map-backdrop"
    aria-hidden="true">
    <WaveSet />
    <div className="map-backdrop__glitch">
      <WaveSet variant="red" />
      <WaveSet variant="cyan" />
      <span className="map-backdrop__tear map-backdrop__tear--a" />
      <span className="map-backdrop__tear map-backdrop__tear--b" />
      <span className="map-backdrop__tear map-backdrop__tear--c" />
      {BACKDROP.blocks.map(([left, top, width, height, tone], index) => (
        <span
          key={index}
          className={`map-backdrop__block map-backdrop__block--${tone}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${width}%`,
            height: `${height}%`,
            animationDelay: `${-index * BACKDROP.blockDelaySeconds}s`,
          }}
        />
      ))}
      <span className="map-backdrop__scanlines" />
      <span className="map-backdrop__roll" />
    </div>
  </div>
)

/** Signal waves drifting across the map plate, broken up by bursts of glitch. */
export const MapBackdrop = memo(Backdrop)
