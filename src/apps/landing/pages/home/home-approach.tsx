import './home-approach.sass'

import { useRef } from 'react'

import { SceneImage } from '@landing/components/scene-image/scene-image'
import { SCENE_SIZES } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { APPROACH } from '@landing/content/home'
import { stepNumber } from '@landing/lib/format/format'
import { stagger } from '@landing/lib/motion/stagger'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'

/**
 * Four step cards on a timeline: each number is a node on the line, which draws from one step to the
 * next on entrance and lights the numbers in turn.
 */
export const HomeApproach = () => {
  const steps = useRef<HTMLOListElement>(null)
  const entrance = useEntrance(steps)

  return (
    <HomeSection
      id={SECTIONS.approach}
      className="approach">
      <div className="landing-column landing-column--max">
        <SectionHead
          id={SECTIONS.approach}
          kicker={APPROACH.kicker}
          title={APPROACH.title}
          intro={APPROACH.intro}
        />
        <ol
          ref={steps}
          className="approach__steps"
          data-inview={entrance}>
          {APPROACH.steps.map((step, index) => (
            <li
              key={step.id}
              className="approach__step"
              style={stagger(index)}>
              <span
                className="approach__number"
                aria-hidden="true">
                {stepNumber(index)}
              </span>
              <div className="approach__card">
                <div
                  className="approach__art"
                  aria-hidden="true">
                  <SceneImage
                    art={step.art}
                    sizes={SCENE_SIZES.approach}
                  />
                </div>
                <div className="approach__content">
                  <h3 className="approach__title">{step.title}</h3>
                  <p className="approach__body">{step.body}</p>
                  <div className="approach__outcome">
                    <p className="approach__outcome-label">{APPROACH.outcomeLabel}</p>
                    <p className="approach__outcome-text">{step.outcome}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </HomeSection>
  )
}
