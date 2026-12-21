import { cssVars } from '@/shared/style/css'

import { useRef } from 'react'

import { ICONS } from '@landing/components/icons/icon-registry'
import { HERO } from '@landing/content/home'
import { imageSet } from '@landing/lib/media/scene-art'
import { useEntrance } from '@landing/lib/motion/use-entrance'

/** "At a glance": four frosted-glass cards over night scenes, entering one after another. */
export const HeroFacts = () => {
  const factsRef = useRef<HTMLUListElement>(null)
  const entrance = useEntrance(factsRef)

  return (
    <>
      <h2 className="visually-hidden">{HERO.factsLabel}</h2>
      <ul
        ref={factsRef}
        className="hero-facts"
        data-inview={entrance}>
        {HERO.facts.map((fact, index) => {
          const Icon = ICONS[fact.icon]
          return (
            <li
              key={fact.id}
              className="hero-facts__card"
              style={cssVars({ '--i': index, '--hero-facts-art': imageSet(fact.art) })}>
              <div className="hero-facts__glass">
                <h3 className="hero-facts__title">
                  <span className="hero-facts__term">
                    <Icon />
                    {fact.term}
                  </span>{' '}
                  <span className="hero-facts__headline">{fact.headline}</span>
                </h3>
                <ul className="hero-facts__list">
                  {fact.items.map((item) => {
                    const ItemIcon = ICONS[item.icon]
                    return (
                      <li
                        key={item.label}
                        className="hero-facts__row">
                        <ItemIcon />
                        <span className="hero-facts__label">{item.label}</span>
                        {item.detail ? (
                          <span className="hero-facts__detail">{item.detail}</span>
                        ) : null}
                        {item.meter === undefined ? null : (
                          <span
                            className="hero-facts__meter"
                            style={cssVars({ '--meter': item.meter })}
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
