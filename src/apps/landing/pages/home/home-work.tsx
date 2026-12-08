import './home-work.sass'

import { type ComponentType, type CSSProperties, type RefObject, useRef } from 'react'

import { CASE_STUDIES, type CaseStudy } from '@/shared/track-record'
import {
  CheckIcon,
  ChipIcon,
  CloudIcon,
  LayersIcon,
} from '@landing/components/icons/icons'
import { SECTIONS, WORK } from '@landing/content/home'
import { useLandingTheme } from '@landing/lib/theme/use-landing-theme'

import { SectionHead } from './section-head'
import { useInView } from './use-in-view'
import { useWorkParallax } from './use-work-parallax'

/** The featured study's focus groups, in order: architecture, platform and data, AI delivery. */
const FOCUS_ICONS: readonly ComponentType[] = [LayersIcon, CloudIcon, ChipIcon]

/** Stagger index within a list, for the entrance delays in home-work.sass. */
const order = (index: number) => ({ '--i': index }) as CSSProperties

/** `data-inview` for an entrance group; left off when motion is reduced, so nothing waits. */
const useEntrance = (ref: RefObject<HTMLElement | null>) => {
  const { reduceMotion } = useLandingTheme()
  const inView = useInView(ref)
  return reduceMotion || inView === undefined ? undefined : String(inView)
}

const Art = ({
  study,
  className,
  sizes,
}: {
  study: CaseStudy
  className: string
  sizes: string
}) => {
  const art = WORK.art[study.id]
  return art ? (
    <div
      className={className}
      aria-hidden="true">
      <img
        src={art.src}
        srcSet={art.srcSet}
        sizes={sizes}
        alt=""
        width={art.width}
        height={art.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  ) : null
}

const Stack = ({ items }: { items: CaseStudy['stack'] }) => (
  <ul
    className="landing-chips case__stack"
    aria-label={WORK.stack}>
    {items.map((item, index) => (
      <li
        key={item}
        style={order(index)}>
        {item}
      </li>
    ))}
  </ul>
)

const Team = ({ team }: { team: CaseStudy['team'] }) =>
  team ? (
    <dl className="case__meta">
      <div>
        <dt>{WORK.team}</dt>
        <dd>{team}</dd>
      </div>
    </dl>
  ) : null

const Points = ({ points }: { points: readonly string[] }) => (
  <ul className="case__highlights">
    {points.map((point, index) => (
      <li
        key={point}
        style={order(index)}>
        <CheckIcon />
        {point}
      </li>
    ))}
  </ul>
)

const Featured = ({ study }: { study: CaseStudy }) => {
  const card = useRef<HTMLElement>(null)
  const tiles = useRef<HTMLDivElement>(null)
  const meta = useRef<HTMLDivElement>(null)
  useWorkParallax(card)

  return (
    <article
      ref={card}
      className="case-featured"
      data-inview={useEntrance(card)}
      aria-labelledby={`case-${study.id}`}>
      <Art
        study={study}
        className="case-featured__scene"
        sizes={WORK.artSizes.featured}
      />
      <div className="case-featured__body">
        <div className="case-featured__intro">
          <p className="case__eyebrow">
            <span className="case__badge">{WORK.featured}</span>
            {study.domain}
          </p>
          <h3
            id={`case-${study.id}`}
            className="case-featured__title">
            {study.title}
          </h3>
          <p className="case__headline">{study.headline}</p>
          <p className="case__context">{study.context}</p>
        </div>

        <div
          ref={tiles}
          className="case-featured__focus"
          data-inview={useEntrance(tiles)}>
          <p className="case__label">{WORK.focus}</p>
          <div className="case-featured__tiles">
            {study.focus.map((group, index) => {
              const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length]
              return (
                <div
                  key={group.title}
                  className="case-tile"
                  style={{ '--tile': index } as CSSProperties}>
                  <span
                    className="case-tile__icon"
                    aria-hidden="true">
                    <Icon />
                  </span>
                  <h4 className="case-tile__title">{group.title}</h4>
                  <Points points={group.points} />
                </div>
              )
            })}
          </div>
        </div>

        <div
          ref={meta}
          className="case-featured__meta"
          data-inview={useEntrance(meta)}>
          <Team team={study.team} />
          <Stack items={study.stack} />
        </div>
      </div>
    </article>
  )
}

const Compact = ({ study, index }: { study: CaseStudy; index: number }) => {
  const card = useRef<HTMLElement>(null)

  return (
    <article
      ref={card}
      className="case-compact"
      style={{ '--card': index } as CSSProperties}
      data-inview={useEntrance(card)}
      aria-labelledby={`case-${study.id}`}>
      <Art
        study={study}
        className="case-compact__art"
        sizes={WORK.artSizes.compact}
      />
      <div className="case-compact__body">
        <p className="case__eyebrow">{study.domain}</p>
        <h3
          id={`case-${study.id}`}
          className="case-compact__title">
          {study.title}
        </h3>
        <p className="case__headline">{study.headline}</p>
        <p className="case__context">{study.context}</p>
        <div className="case__focus">
          {study.focus.map((group) => (
            <div key={group.title}>
              <h4 className="case__label">{group.title}</h4>
              <Points points={group.points} />
            </div>
          ))}
        </div>
        <Team team={study.team} />
        <Stack items={study.stack} />
      </div>
    </article>
  )
}

/**
 * The featured study on a night stage (scene, scrim, frosted focus tiles), then the others as themed
 * cards with a scene header. Entrances run once per group as it scrolls into view.
 */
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
            {rest.map((study, index) => (
              <Compact
                key={study.id}
                study={study}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
