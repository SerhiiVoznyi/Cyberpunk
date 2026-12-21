import './hero-sky.sass'
import { cssVars } from '@/shared/style/css'

import { SATELLITES } from '@landing/constants/sky'
import { METEOR_STYLES, SKY_LAYERS, TWINKLES } from '@landing/lib/sky/star-field'

/**
 * The hero's night sky: three star layers at different depths, twinkling stars, passing satellites
 * and the odd shooting star. Stars are drawn here, not in the photo, so they stay sharp at any size and can move
 * on their own for the parallax. Positions come from a fixed seed, so every load draws the same sky.
 */
export const HeroSky = () => (
  <div
    className="hero-sky"
    aria-hidden="true">
    {SKY_LAYERS.map((layer) => (
      <svg
        key={layer.depth}
        className={`hero-sky__layer hero-sky__layer--${layer.depth}`}
        focusable="false">
        <defs>
          <pattern
            id={`hero-sky-${layer.depth}`}
            width={layer.tile}
            height={layer.tile}
            patternUnits="userSpaceOnUse">
            {layer.paths.map((path) => (
              <path
                key={`${path.tint}-${path.glow}`}
                className={`hero-sky__stars hero-sky__stars--${path.tint} hero-sky__stars--${path.glow}`}
                d={path.d}
              />
            ))}
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#hero-sky-${layer.depth})`}
        />
      </svg>
    ))}
    <div className="hero-sky__layer hero-sky__layer--near">
      {TWINKLES.map((twinkle) => (
        <span
          key={`${twinkle.left}-${twinkle.top}`}
          className="hero-sky__twinkle"
          style={twinkle}
        />
      ))}
    </div>
    <div className="hero-sky__layer hero-sky__layer--mid">
      {SATELLITES.map((satellite) => (
        <span
          key={satellite.top}
          className="hero-sky__satellite"
          style={cssVars(satellite)}
        />
      ))}
    </div>
    <div className="hero-sky__meteors">
      {METEOR_STYLES.map((meteor) => (
        <span
          key={`${meteor.left}-${meteor.top}`}
          className="hero-sky__meteor"
          style={meteor}
        />
      ))}
    </div>
  </div>
)
