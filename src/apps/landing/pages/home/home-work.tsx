import './home-work.sass'

import { CASE_STUDIES, type CaseStudy } from '@/shared/track-record'
import { CheckIcon } from '@landing/components/icons/icons'
import { SECTIONS, WORK } from '@landing/content/home'

import { SectionHead } from './section-head'

const Stack = ({ items }: { items: CaseStudy['stack'] }) => (
  <ul
    className="landing-chips"
    aria-label={WORK.stack}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

const Featured = ({ study }: { study: CaseStudy }) => (
  <article
    className="case-featured landing-reveal"
    aria-labelledby={`case-${study.id}`}>
    <div className="case-featured__main">
      <p className="case__eyebrow">
        <span className="case__badge">{WORK.featured}</span>
        {study.domain}
      </p>
      <h3
        id={`case-${study.id}`}
        className="case-featured__title">
        {study.title}
      </h3>
      <dl className="case__meta">
        <div>
          <dt>{WORK.role}</dt>
          <dd>{study.role}</dd>
        </div>
        <div>
          <dt>{WORK.period}</dt>
          <dd>{study.period}</dd>
        </div>
        {study.team ? (
          <div>
            <dt>{WORK.team}</dt>
            <dd>{study.team}</dd>
          </div>
        ) : null}
      </dl>
      <p className="case__context">{study.context}</p>
    </div>
    <div className="case-featured__side">
      <h4 className="case__label">{WORK.highlights}</h4>
      <ul className="case__highlights">
        {study.highlights.map((highlight) => (
          <li key={highlight}>
            <CheckIcon />
            {highlight}
          </li>
        ))}
      </ul>
      <Stack items={study.stack} />
    </div>
  </article>
)

const Compact = ({ study }: { study: CaseStudy }) => (
  <article
    className="case-compact landing-reveal"
    aria-labelledby={`case-${study.id}`}>
    <p className="case__eyebrow">{study.domain}</p>
    <h3
      id={`case-${study.id}`}
      className="case-compact__title">
      {study.title}
    </h3>
    <p className="case-compact__role">
      {study.role} · {study.period}
    </p>
    <p className="case__context">{study.context}</p>
    <Stack items={study.stack} />
  </article>
)

export const HomeWork = () => {
  const [featured, ...rest] = CASE_STUDIES
  return (
    <section
      id={SECTIONS.work}
      className="work landing-section"
      aria-labelledby={`${SECTIONS.work}-title`}>
      <div className="landing-column landing-column--max">
        <SectionHead
          id={SECTIONS.work}
          kicker={WORK.kicker}
          title={WORK.title}
          intro={WORK.intro}
        />
        <div className="work__list">
          {featured ? <Featured study={featured} /> : null}
          <div className="work__compact">
            {rest.map((study) => (
              <Compact
                key={study.id}
                study={study}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
