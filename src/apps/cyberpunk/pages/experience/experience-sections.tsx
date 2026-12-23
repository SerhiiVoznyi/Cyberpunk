import { HazardRule, NdaNote, Sticker, TagChips } from '@cyberpunk/components'
import {
  EMPLOYERS,
  IMPACT,
  IMPACT_INTRO,
  IMPACT_RECORD,
  PROJECTS,
} from '@cyberpunk/content/career'
import { PROFILE } from '@cyberpunk/content/profile'
import { STICKERS } from '@cyberpunk/content/stickers'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { useDecorated } from '@cyberpunk/lib/reader'

import { CareerTimeline } from './career-timeline'
import { ProjectList } from './project-list'

export const ExperienceCareer = () => {
  const decorated = useDecorated()
  return (
    <>
      {decorated && (
        <Sticker
          src={STICKERS.server}
          rotate={8}
        />
      )}
      <p className="sheet-text">{PROFILE.careerSummary}</p>
      <CareerTimeline
        entries={EMPLOYERS}
        origin={artbookMessages.get().experiencePage.origin(PROFILE.experience)}
      />
      <NdaNote />
    </>
  )
}

export const ExperienceProjects = () => (
  <>
    <ProjectList projects={PROJECTS} />
    <NdaNote />
  </>
)

export const ExperienceImpact = () => {
  const decorated = useDecorated()
  return (
    <>
      {decorated && (
        <Sticker
          src={STICKERS.nodes}
          rotate={6}
        />
      )}
      <p className="sheet-text">{IMPACT_INTRO}</p>
      <dl className="impact-grid">
        {IMPACT.map((metric) => (
          <div
            key={metric.label}
            className="impact-grid__tile">
            <dt>{metric.label}</dt>
            <dd className="impact-grid__value">{metric.value}</dd>
            <dd className="impact-grid__detail">{metric.detail}</dd>
          </div>
        ))}
      </dl>
      {IMPACT_RECORD.map((group) => (
        <section
          key={group.title}
          aria-label={group.title}>
          <h3 className="sheet-subhead">{group.title}</h3>
          <ul className="sheet-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

export const ExperienceStack = () => {
  const decorated = useDecorated()
  return (
    <>
      {decorated && (
        <>
          <HazardRule
            tone="ink"
            className="experience__rule"
          />
          <Sticker
            src={STICKERS.chip}
            rotate={-7}
          />
        </>
      )}
      <dl className="experience__stack">
        {PROFILE.stackGroups.map((group) => (
          <div key={group.area}>
            <dt>{group.area}</dt>
            <dd>
              <TagChips items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}
