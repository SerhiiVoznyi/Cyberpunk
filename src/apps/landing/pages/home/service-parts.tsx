import { preload } from 'react-dom'
import { Tabs } from '@mantine/core'

import { ICONS } from '@landing/components/icons/icon-registry'
import { CheckIcon } from '@landing/components/icons/icons'
import { SceneImage } from '@landing/components/scene-image/scene-image'
import { SCENE_SIZES } from '@landing/constants/assets'
import { SERVICES } from '@landing/content/home'
import { stepNumber } from '@landing/lib/format/format'
import { stagger } from '@landing/lib/motion/stagger'

export type Service = (typeof SERVICES.items)[number]

const REASONS = ['cause', 'importance', 'value'] as const

const ids = (id: Service['id']) => ({
  name: `service-${id}-name`,
  teaser: `service-${id}-teaser`,
  title: `service-${id}-title`,
})

/** Hovering or focusing a card fetches its lazy scene, so it is ready when the card is picked. */
const preloadArt = (service: Service) =>
  preload(service.art.src, {
    as: 'image',
    imageSrcSet: service.art.srcSet,
    imageSizes: SCENE_SIZES.services,
  })

/** One service card in the tablist. */
export const ServiceTab = ({ service, index }: { service: Service; index: number }) => {
  const Icon = ICONS[service.icon]
  return (
    <Tabs.Tab
      value={service.id}
      className="service-tab"
      style={stagger(index)}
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
        {stepNumber(index)}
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
}

/** Every service's scene in one layer, so the active one cross-fades in behind the panels. */
export const ServiceScenes = ({ active }: { active: Service['id'] }) => (
  <div
    className="services-stage__art"
    aria-hidden="true">
    {SERVICES.items.map((service) => (
      <SceneImage
        key={service.id}
        className="services-stage__image"
        data-active={service.id === active || undefined}
        art={service.art}
        sizes={SCENE_SIZES.services}
      />
    ))}
  </div>
)

/** One service's text: the pitch, why it matters, and what the business gets. */
export const ServicePanel = ({ service }: { service: Service }) => (
  <Tabs.Panel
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
            <h4 className="service-panel__label">{SERVICES.labels[reason]}</h4>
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
)
