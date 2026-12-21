import { ICONS } from '@landing/components/icons/icon-registry'
import { HERO } from '@landing/content/home'

/** The four roles under the hero copy, each with its icon. */
export const HeroPillars = () => (
  <ul className="hero-pillars">
    {HERO.pillars.map((pillar) => {
      const Icon = ICONS[pillar.icon]
      return (
        <li
          key={pillar.title}
          className="hero-pillars__item">
          <span
            className="hero-pillars__icon"
            aria-hidden="true">
            <Icon />
          </span>
          <p className="hero-pillars__title">{pillar.title}</p>
          <p className="hero-pillars__body">{pillar.body}</p>
        </li>
      )
    })}
  </ul>
)
