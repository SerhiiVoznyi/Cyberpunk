type SectionHeadProps = {
  /** The section's id; the heading gets `${id}-title` for `aria-labelledby`. */
  id: string
  kicker: string
  title: string
  intro?: string
  className?: string
}

/** Kicker, `h2` and optional intro. The heading takes focus when a `#section` link lands here. */
export const SectionHead = ({
  id,
  kicker,
  title,
  intro,
  className,
}: SectionHeadProps) => (
  <div
    className={
      className ? `landing-section__head ${className}` : 'landing-section__head'
    }>
    <p className="landing-section__kicker">{kicker}</p>
    <h2
      id={`${id}-title`}
      className="landing-section__title"
      tabIndex={-1}
      data-section-heading>
      {title}
    </h2>
    {intro ? <p className="landing-section__intro">{intro}</p> : null}
  </div>
)
