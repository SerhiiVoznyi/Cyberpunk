import './home-approach.sass'

import { type CSSProperties, useRef } from 'react'

import { APPROACH, SECTIONS } from '@landing/content/home'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { SectionHead } from './section-head'

/**
 * Four step cards on a timeline: each number is a node on the line, which draws from one step to the
 * next on entrance and lights the numbers in turn.
 */
export const HomeApproach = () => {
  const steps = useRef<HTMLOListElement>(null)
  const entrance = useEntrance(steps)

  return (
    <section
      id={SECTIONS.approach}
      className="approach landing-section"
      aria-labelledby={`${SECTIONS.approach}-title`}>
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
              style={{ '--i': index } as CSSProperties}>
              <span
                className="approach__number"
                aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="approach__card">
                <div
                  className="approach__art"
                  aria-hidden="true">
                  <img
                    src={step.art.src}
                    srcSet={step.art.srcSet}
                    sizes={APPROACH.artSizes}
                    alt=""
                    width={step.art.width}
                    height={step.art.height}
                    loading="lazy"
                    decoding="async"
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
    </section>
  )
}
