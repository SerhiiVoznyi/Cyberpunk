import { MAIN_SITE_HREF } from '@/shared/constants/routes'
import { localHref } from '@/shared/i18n/active-locale'
import { BOARD_COPY } from '@cyberpunk/content/site-map'

import { MAP_JACK } from './map-layout'
import { perkSlot } from './perk-slot'

// The landing page lives outside the artbook's router basename, so this is a plain document link.
export const JackOut = () => (
  <span
    className="skill-tree__perk skill-tree__perk--jack skill-tree__perk--tip-right"
    style={perkSlot(MAP_JACK)}>
    <a
      href={localHref(MAIN_SITE_HREF)}
      className="skill-tree__tile"
      aria-label={BOARD_COPY.jack.label}>
      <span
        className="skill-tree__face"
        aria-hidden="true">
        <i className="skill-tree__plug las la-plug" />
      </span>
      <span
        className="skill-tree__name"
        aria-hidden="true">
        {BOARD_COPY.jack.name}
      </span>
      <span
        className="skill-tree__tip"
        aria-hidden="true">
        <span className="skill-tree__tip-head">{`${BOARD_COPY.exit} // ${MAP_JACK.code}`}</span>
        <span className="skill-tree__tip-place">{BOARD_COPY.jack.place}</span>
        <span className="skill-tree__tip-teaser">{BOARD_COPY.jack.teaser}</span>
      </span>
    </a>
  </span>
)
