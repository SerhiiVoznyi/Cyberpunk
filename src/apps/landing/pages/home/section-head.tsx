import { sectionTitleId } from '@landing/constants/routes'

type SectionHeadProps = {
  /** The section's id; the heading gets `sectionTitleId(id)` for `aria-labelledby`. */
  id: string
  kicker: string
  title: string
  intro?: string
}

/**
 * Display kicker (the title's size, glowing accent), `h2` and optional intro. The heading takes
 * focus when a `#section` link lands here.
 */
export const SectionHead = ({ id, kicker, title, intro }: SectionHeadProps) => (
  <div className="landing-section__head">
    <p className="landing-section__kicker landing-section__kicker--display">{kicker}</p>
    <h2
      id={sectionTitleId(id)}
      className="landing-section__title"
      tabIndex={-1}
      data-section-heading>
      {title}
    </h2>
    {intro ? <p className="landing-section__intro">{intro}</p> : null}
  </div>
)
