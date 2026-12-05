import './home-approach.sass'

import { APPROACH, SECTIONS } from '@landing/content/home'

import { SectionHead } from './section-head'

export const HomeApproach = () => (
  <section
    id={SECTIONS.approach}
    className="approach landing-section"
    aria-labelledby={`${SECTIONS.approach}-title`}>
    <div className="landing-column landing-column--max">
      <SectionHead
        id={SECTIONS.approach}
        kicker={APPROACH.kicker}
        title={APPROACH.title}
      />
      <ol className="approach__steps">
        {APPROACH.steps.map((step, index) => (
          <li
            key={step.title}
            className="approach__step landing-reveal">
            <span
              className="approach__number"
              aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="approach__title">{step.title}</h3>
            <p className="approach__body">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
