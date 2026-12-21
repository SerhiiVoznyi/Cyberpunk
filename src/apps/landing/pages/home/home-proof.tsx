import './home-proof.sass'

import { useRef } from 'react'

import { IMPACT, IMPACT_INTRO } from '@/shared/track-record'
import { SceneImage } from '@landing/components/scene-image/scene-image'
import { SCENE_SIZES } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { PROOF } from '@landing/content/home'
import { stagger } from '@landing/lib/motion/stagger'
import { useEntrance } from '@landing/lib/motion/use-entrance'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'
import { countAt, useCountUp } from './use-count-up'

/**
 * The navy band over an orbit scene (a space station above a planet's night side): frosted metric tiles enter one after another, their numbers
 * count up once and an accent bar draws under each. Screen readers get the real value only.
 */
export const HomeProof = () => {
  const { reduceMotion } = useLandingTheme()
  const grid = useRef<HTMLUListElement>(null)
  const entrance = useEntrance(grid)
  const progress = useCountUp(grid, reduceMotion)

  return (
    <HomeSection
      id={SECTIONS.trackRecord}
      className="proof landing-band">
      <div
        className="proof__scene"
        aria-hidden="true">
        <SceneImage
          art={PROOF.art}
          sizes={SCENE_SIZES.proof}
        />
      </div>
      <div className="proof__inner landing-column landing-column--max">
        <SectionHead
          id={SECTIONS.trackRecord}
          kicker={PROOF.kicker}
          title={PROOF.title}
          intro={IMPACT_INTRO}
        />
        <ul
          ref={grid}
          className="proof__grid"
          data-inview={entrance}>
          {IMPACT.map((metric, index) => (
            <li
              key={metric.label}
              className="proof__item"
              style={stagger(index)}>
              <p className="proof__value">
                <span className="visually-hidden">{metric.value}</span>
                <span
                  className="proof__count"
                  data-value={metric.value}
                  aria-hidden="true">
                  {countAt(metric.value, progress)}
                </span>
              </p>
              <p className="proof__label">{metric.label}</p>
              <p className="proof__detail">{metric.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </HomeSection>
  )
}
