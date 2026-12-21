import './home-services.sass'
import { cssVars } from '@/shared/style/css'

import { useRef, useState } from 'react'
import { Tabs } from '@mantine/core'

import { SERVICE_SHEEN_ANIMATION, SERVICES_EXPLORER_ID } from '@landing/constants/dom'
import { SERVICES_ROW_QUERY } from '@landing/constants/media'
import { SECTIONS, sectionTitleId } from '@landing/constants/routes'
import { SERVICES } from '@landing/content/home'
import { useMedia } from '@landing/lib/media/use-media'
import { useEntrance } from '@landing/lib/motion/use-entrance'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'
import { type Service, ServicePanel, ServiceScenes, ServiceTab } from './service-parts'

const indexOf = (id: string | null) =>
  SERVICES.items.findIndex((service) => service.id === id)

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
    id: Service['id']
    direction: 'next' | 'prev'
  }>({
    id: SERVICES.items[0].id,
    direction: 'next',
  })
  const active = selection.id
  // Phones stack the cards, so the tablist turns vertical and Up/Down move between them.
  const wide = useMedia(SERVICES_ROW_QUERY)

  const select = (value: string | null) => {
    const next = indexOf(value)
    if (next < 0) return
    setSelection((current) => ({
      id: SERVICES.items[next].id,
      direction: next < indexOf(current.id) ? 'prev' : 'next',
    }))
  }

  return (
    <HomeSection
      id={SECTIONS.services}
      className="services">
      <div className="landing-column landing-column--max">
        <SectionHead
          id={SECTIONS.services}
          kicker={SERVICES.kicker}
          title={SERVICES.title}
          intro={SERVICES.intro}
        />
        <Tabs
          id={SERVICES_EXPLORER_ID}
          className="services__explorer"
          classNames={{ tabLabel: 'service-tab__label' }}
          unstyled
          value={active}
          onChange={select}
          activateTabWithKeyboard={false}
          orientation={wide ? 'horizontal' : 'vertical'}>
          <Tabs.List
            ref={tabs}
            className="services__tabs"
            style={cssVars({ '--services-active': indexOf(active) })}
            data-inview={entrance}
            data-sheen={sheen || undefined}
            onAnimationEnd={(event) => {
              if (event.animationName === SERVICE_SHEEN_ANIMATION) setSheen(false)
            }}
            aria-labelledby={sectionTitleId(SECTIONS.services)}>
            {SERVICES.items.map((service, index) => (
              <ServiceTab
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </Tabs.List>

          <div
            className="services-stage"
            data-direction={selection.direction}>
            <ServiceScenes active={active} />
            {SERVICES.items.map((service) => (
              <ServicePanel
                key={service.id}
                service={service}
              />
            ))}
          </div>
        </Tabs>
      </div>
    </HomeSection>
  )
}
