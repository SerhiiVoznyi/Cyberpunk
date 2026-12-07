import './home-services.sass'

import { type ComponentType, useState } from 'react'
import { preload } from 'react-dom'
import { Tabs } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

import {
  CheckIcon,
  ChevronDownIcon,
  CompassIcon,
  LayersIcon,
  UsersIcon,
} from '@landing/components/icons/icons'
import {
  SECTIONS,
  type ServiceIcon,
  type ServiceId,
  SERVICES,
} from '@landing/content/home'

import { SectionHead } from './section-head'

const ICONS: Record<ServiceIcon, ComponentType> = {
  compass: CompassIcon,
  layers: LayersIcon,
  users: UsersIcon,
}

const REASONS = ['cause', 'importance', 'value'] as const

const isServiceId = (value: string | null): value is ServiceId =>
  SERVICES.items.some((service) => service.id === value)

const ids = (id: ServiceId) => ({
  name: `service-${id}-name`,
  teaser: `service-${id}-teaser`,
  title: `service-${id}-title`,
})

/** Hovering or focusing a card fetches its scene, so the panel opens with it on the first click. */
const preloadArt = (service: (typeof SERVICES.items)[number]) =>
  preload(service.art.src, {
    as: 'image',
    imageSrcSet: service.art.srcSet,
    imageSizes: SERVICES.artSizes,
  })

/**
 * Three card tabs over one night-stage panel, which stays hidden until a card is clicked; clicking the
 * open card closes it again. All scenes sit in one layer outside the panels, so the active one
 * cross-fades in; the panels hold only text.
 */
export const HomeServices = () => {
  const [active, setActive] = useState<ServiceId | null>(null)
  // Phones stack the cards, so the tablist turns vertical and Up/Down move between them.
  const wide = useMediaQuery('(min-width: 768px)', undefined, {
    getInitialValueInEffect: false,
  })

  return (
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
          displayKicker
        />
        <Tabs
          id="services-explorer"
          className="services__explorer"
          classNames={{ tabLabel: 'service-tab__label' }}
          unstyled
          value={active}
          onChange={(value) => setActive(isServiceId(value) ? value : null)}
          allowTabDeactivation
          activateTabWithKeyboard={false}
          orientation={wide ? 'horizontal' : 'vertical'}>
          <Tabs.List
            className="services__tabs"
            aria-labelledby={`${SECTIONS.services}-title`}>
            {SERVICES.items.map((service, index) => {
              const Icon = ICONS[service.icon]
              return (
                <Tabs.Tab
                  key={service.id}
                  value={service.id}
                  className="service-tab landing-reveal"
                  aria-labelledby={ids(service.id).name}
                  aria-describedby={ids(service.id).teaser}
                  onPointerEnter={() => preloadArt(service)}
                  onFocus={() => preloadArt(service)}>
                  <span
                    className="service-tab__icon"
                    aria-hidden="true">
                    <Icon />
                  </span>
                  <span
                    className="service-tab__number"
                    aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="service-tab__chevron"
                    aria-hidden="true">
                    <ChevronDownIcon />
                  </span>
                  <span
                    id={ids(service.id).name}
                    className="service-tab__name">
                    {service.title}
                  </span>
                  <span
                    id={ids(service.id).teaser}
                    className="service-tab__teaser">
                    {service.teaser}
                  </span>
                </Tabs.Tab>
              )
            })}
          </Tabs.List>

          <div
            className="services-stage"
            hidden={active === null}>
            <div
              className="services-stage__art"
              aria-hidden="true">
              {SERVICES.items.map((service) => (
                <img
                  key={service.id}
                  className="services-stage__image"
                  data-active={service.id === active || undefined}
                  src={service.art.src}
                  srcSet={service.art.srcSet}
                  sizes={SERVICES.artSizes}
                  alt=""
                  width={service.art.width}
                  height={service.art.height}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>

            {SERVICES.items.map((service) => (
              <Tabs.Panel
                key={service.id}
                value={service.id}
                className="service-panel"
                tabIndex={0}
                aria-labelledby={ids(service.id).title}>
                <div className="service-panel__main">
                  <h3
                    id={ids(service.id).title}
                    className="service-panel__title">
                    {service.title}
                  </h3>
                  <p className="service-panel__lead">{service.body}</p>
                  <div className="service-panel__reasons">
                    {REASONS.map((reason) => (
                      <div
                        key={reason}
                        className="service-panel__reason">
                        <h4 className="service-panel__label">
                          {SERVICES.labels[reason]}
                        </h4>
                        <p>{service[reason]}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="service-panel__deliverables">
                  <h4 className="service-panel__label">{SERVICES.labels.points}</h4>
                  <ul className="service-panel__points">
                    {service.points.map((point) => (
                      <li key={point}>
                        <CheckIcon />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Tabs.Panel>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  )
}
