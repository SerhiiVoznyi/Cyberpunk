import './home-services.sass'

import type { ComponentType } from 'react'

import {
  CheckIcon,
  CompassIcon,
  LayersIcon,
  UsersIcon,
} from '@landing/components/icons/icons'
import { SECTIONS, type ServiceIcon, SERVICES } from '@landing/content/home'

import { SectionHead } from './section-head'

const ICONS: Record<ServiceIcon, ComponentType> = {
  compass: CompassIcon,
  layers: LayersIcon,
  users: UsersIcon,
}

export const HomeServices = () => (
  <section
    id={SECTIONS.services}
    className="services landing-section"
    aria-labelledby={`${SECTIONS.services}-title`}>
    <div className="landing-column landing-column--max">
      <SectionHead
        id={SECTIONS.services}
        kicker={SERVICES.kicker}
        title={SERVICES.title}
        intro={SERVICES.intro}
      />
      <ul className="services__grid">
        {SERVICES.items.map((service) => {
          const Icon = ICONS[service.icon]
          return (
            <li
              key={service.title}
              className="service-card landing-reveal">
              <span
                className="service-card__icon"
                aria-hidden="true">
                <Icon />
              </span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__body">{service.body}</p>
              <ul className="service-card__points">
                {service.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </div>
  </section>
)
