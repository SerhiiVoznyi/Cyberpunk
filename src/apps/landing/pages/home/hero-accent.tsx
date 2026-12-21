/** Text with one highlighted word, as in the banner's "with AI". */
export const HeroAccent = ({
  text,
}: {
  text: { before: string; accent: string; after: string }
}) => (
  <>
    {text.before}
    <span className="hero__accent">{text.accent}</span>
    {text.after}
  </>
)
