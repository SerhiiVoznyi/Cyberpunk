import { CorpName, TagChips } from '@cyberpunk/components'
import { PROJECT_EMBLEM_SIZE, projectEmblem } from '@cyberpunk/constants/assets'
import type { Project } from '@cyberpunk/content/career'
import { artbookMessages } from '@cyberpunk/i18n/messages'

const LABELS = artbookMessages.get().labels

export const ProjectList = ({ projects }: { projects: readonly Project[] }) => (
  <ol className="project-list">
    {projects.map((project) => (
      <li key={project.id}>
        <article
          className="project-card"
          aria-labelledby={`project-${project.id}`}>
          <header className="project-card__header">
            <img
              className="project-card__emblem"
              src={projectEmblem(project.id)}
              alt=""
              width={PROJECT_EMBLEM_SIZE}
              height={PROJECT_EMBLEM_SIZE}
              loading="lazy"
              decoding="async"
            />
            <div>
              {project.period && <p className="project-card__period">{project.period}</p>}
              <h3
                id={`project-${project.id}`}
                className="project-card__title">
                {project.title}
              </h3>
              <p className="project-card__domain">{project.domain}</p>
            </div>
          </header>
          <dl className="project-card__meta">
            <div>
              <dt>{LABELS.client}</dt>
              <dd>
                <CorpName corp={project.customer} />
              </dd>
            </div>
            {project.role && (
              <div>
                <dt>{LABELS.role}</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.team && (
              <div>
                <dt>{LABELS.team}</dt>
                <dd>{project.team}</dd>
              </div>
            )}
          </dl>
          <p className="project-card__context">{project.context}</p>
          <ul className="project-card__highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <TagChips
            items={project.stack}
            label={LABELS.stack}
          />
        </article>
      </li>
    ))}
  </ol>
)
