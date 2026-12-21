import './home-hero.sass'

import { useRef } from 'react'

import { SECTIONS } from '@landing/constants/routes'
import { HERO } from '@landing/content/home'

import { HeroAccent } from './hero-accent'
import { HeroCopy } from './hero-copy'
import { HeroFacts } from './hero-facts'
import { HeroPhoto } from './hero-photo'
import { HeroPillars } from './hero-pillars'
import { useHeroParallax } from './use-hero-parallax'

export const HomeHero = () => {
  const heroRef = useRef<HTMLElement>(null)
  useHeroParallax(heroRef)

  return (
    <section
      ref={heroRef}
      id={SECTIONS.hero}
      className="hero"
      aria-label={HERO.label}
      data-back-to-top-anchor="">
      <div className="hero__stage">
        <div className="hero__inner landing-column landing-column--max">
          <HeroCopy />
          <HeroPillars />
        </div>
        <HeroPhoto />
      </div>

      <div className="hero__footer landing-column landing-column--max">
        <p className="hero__motto">
          <span className="hero__motto-text">
            <span
              className="hero__quote"
              aria-hidden="true">
              &ldquo;
            </span>
            <HeroAccent text={HERO.motto} />
            <span
              className="hero__quote"
              aria-hidden="true">
              &rdquo;
            </span>
          </span>
        </p>
        <HeroFacts />
      </div>
    </section>
  )
}
