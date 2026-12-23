import './edition.sass'

import { CYBERPUNK_BASE } from '@/shared/constants/routes'
import { localHref } from '@/shared/i18n/active-locale'
import { PROFILE_FACTS } from '@/shared/profile'
import { FOOTER } from '@landing/content/home'

import { ArrowRightIcon } from '../icons/icons'

/** The Cyberpunk edition strip under the footer: a signal-yellow field, then the legal bar. */
export const EditionStrip = () => (
  <div className="edition">
    <div className="edition__field">
      <div
        className="edition__stamps"
        aria-hidden="true">
        {Object.entries(FOOTER.edition.stamps).map(([key, word]) => (
          <span
            key={key}
            className={`edition__stamp edition__stamp--${key}`}>
            {word}
          </span>
        ))}
      </div>
      <div className="edition__inner landing-column landing-column--max">
        <p
          className="edition__tag"
          aria-hidden="true">
          {FOOTER.edition.tag}
        </p>
        <p className="edition__lead">{FOOTER.edition.lead}</p>
        <p className="edition__body">{FOOTER.edition.body}</p>
        <a
          href={localHref(CYBERPUNK_BASE)}
          className="edition__cta">
          {FOOTER.edition.label}
          <ArrowRightIcon />
        </a>
      </div>
    </div>
    <div className="edition__bar">
      <p className="edition__legal landing-column landing-column--max">
        © {new Date().getFullYear()} {PROFILE_FACTS.name}
      </p>
    </div>
  </div>
)
