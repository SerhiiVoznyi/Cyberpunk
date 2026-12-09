import './home-services.sass'

import { type ComponentType, type CSSProperties, useRef, useState } from 'react'
import { preload } from 'react-dom'
import { Tabs } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

import {
  CheckIcon,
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
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { SectionHead } from './section-head'

const ICONS: Record<ServiceIcon, ComponentType> = {
  compass: CompassIcon,
  layers: LayersIcon,
  users: UsersIcon,
}

const REASONS = ['cause', 'importance', 'value'] as const

const indexOf = (id: string | null) =>
  SERVICES.items.findIndex((service) => service.id === id)

const ids = (id: ServiceId) => ({
  name: `service-${id}-name`,
  teaser: `service-${id}-teaser`,
  title: `service-${id}-title`,
})

/** Hovering or focusing a card fetches its lazy scene, so it is ready when the card is picked. */
const preloadArt = (service: (typeof SERVICES.items)[number]) =>
  preload(service.art.src, {
    as: 'image',
    imageSrcSet: service.art.srcSet,
    imageSizes: SERVICES.artSizes,
  })

/**
 * Three card tabs over one night-stage panel; the first is open on load and one is always selected.
 * All scenes sit in one layer outside the panels, so the active one cross-fades in; the panels hold
 * only text, which enters from the side the visitor moved toward. The cards enter one after another
 * on the first scroll into view, and a sheen crosses the selected card once.
 */
export const HomeServices = () => {
  const tabs = useRef<HTMLDivElement>(null)
  const entrance = useEntrance(tabs)
  // Cleared when the sheen ends, so switching cards later never replays it.
  const [sheen, setSheen] = useState(true)
  const [selection, setSelection] = useState<{
    id: ServiceId
    direction: 'next' | 'prev'
  }>({
    id: SERVICES.items[0].id,
    direction: 'next',
  })
  const active = selection.id
  const activeIndex = indexOf(active)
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
        />
        <Tabs
          id="services-explorer"
          className="services__explorer"
          classNames={{ tabLabel: 'service-tab__label' }}
          unstyled
          value={active}
          onChange={(value) => {
            const next = indexOf(value)
            if (next < 0) return
            setSelection((current) => ({
              id: SERVICES.items[next].id,
              direction: next < indexOf(current.id) ? 'prev' : 'next',
            }))
          }}
          activateTabWithKeyboard={false}
          orientation={wide ? 'horizontal' : 'vertical'}>
          <Tabs.List
            ref={tabs}
            className="services__tabs"
            style={{ '--services-active': activeIndex } as CSSProperties}
            data-inview={entrance}
            data-sheen={sheen || undefined}
            onAnimationEnd={(event) => {
              if (event.animationName === 'service-sheen') setSheen(false)
            }}
            aria-labelledby={`${SECTIONS.services}-title`}>
            {SERVICES.items.map((service, index) => {
              const Icon = ICONS[service.icon]
              return (
                <Tabs.Tab
                  key={service.id}
                  value={service.id}
                  className="service-tab"
                  style={{ '--i': index } as CSSProperties}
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
            data-direction={selection.direction}>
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
