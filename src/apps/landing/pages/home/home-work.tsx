import './home-work.sass'

import { useRef } from 'react'

import { cssVars } from '@/shared/dom/style'
import { CASE_STUDIES, type CaseStudy } from '@/shared/track-record'
import { ICONS } from '@landing/components/icons/icon-registry'
import { CheckIcon } from '@landing/components/icons/icons'
import { SceneImage } from '@landing/components/scene-image/scene-image'
import { SCENE_SIZES } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { WORK } from '@landing/content/home'
import { stagger } from '@landing/lib/motion/stagger'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'
import { useWorkParallax } from './use-work-parallax'

const titleId = (study: CaseStudy) => `case-${study.id}`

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
      <SceneImage
        art={art}
        sizes={sizes}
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
        style={stagger(index)}>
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
        style={stagger(index)}>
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
  const cardEntrance = useEntrance(card)
  const tilesEntrance = useEntrance(tiles)
  const metaEntrance = useEntrance(meta)
  useWorkParallax(card)

  return (
    <article
      ref={card}
      className="case-featured"
      data-inview={cardEntrance}
      aria-labelledby={titleId(study)}>
      <Art
        study={study}
        className="case-featured__scene"
        sizes={SCENE_SIZES.workFeatured}
      />
      <div className="case-featured__body">
        <div className="case-featured__intro">
          <p className="case__eyebrow">
            <span className="case__badge">{WORK.featured}</span>
            {study.domain}
          </p>
          <h3
            id={titleId(study)}
            className="case-featured__title">
            {study.title}
          </h3>
          <p className="case__headline">{study.headline}</p>
          <p className="case__context">{study.context}</p>
        </div>

        <div
          ref={tiles}
          className="case-featured__focus"
          data-inview={tilesEntrance}>
          <p className="case__label">{WORK.focus}</p>
          <div className="case-featured__tiles">
            {study.focus.map((group, index) => {
              const Icon = ICONS[WORK.focusIcons[index % WORK.focusIcons.length]]
              return (
                <div
                  key={group.title}
                  className="case-tile"
                  style={cssVars({ '--tile': index })}>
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
          data-inview={metaEntrance}>
          <Team team={study.team} />
          <Stack items={study.stack} />
        </div>
      </div>
    </article>
  )
}

const Compact = ({ study, index }: { study: CaseStudy; index: number }) => {
  const card = useRef<HTMLElement>(null)
  const entrance = useEntrance(card)

  return (
    <article
      ref={card}
      className="case-compact"
      style={cssVars({ '--card': index })}
      data-inview={entrance}
      aria-labelledby={titleId(study)}>
      <Art
        study={study}
        className="case-compact__art"
        sizes={SCENE_SIZES.workCompact}
      />
      <div className="case-compact__body">
        <p className="case__eyebrow">{study.domain}</p>
        <h3
          id={titleId(study)}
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
    <HomeSection
      id={SECTIONS.work}
      className="work">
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
    </HomeSection>
  )
}
