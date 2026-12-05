import './home-proof.sass'

import { IMPACT, IMPACT_INTRO } from '@/shared/track-record'
import { PROOF } from '@landing/content/home'

import { SectionHead } from './section-head'

export const HomeProof = () => (
  <section
    className="proof landing-band landing-section"
    aria-labelledby="proof-title">
    <div className="landing-column landing-column--max">
      <SectionHead
        id="proof"
        kicker={PROOF.kicker}
        title={PROOF.title}
        intro={IMPACT_INTRO}
      />
      <ul className="proof__grid">
        {IMPACT.map((metric) => (
          <li
            key={metric.label}
            className="proof__item landing-reveal">
            <p className="proof__value">{metric.value}</p>
            <p className="proof__label">{metric.label}</p>
            <p className="proof__detail">{metric.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
