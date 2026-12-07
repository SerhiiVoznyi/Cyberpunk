/** Overlapping colour dots, decorative: the theme's name always sits beside them. */
export const ThemeSwatches = ({
  colors,
  className = 'appearance__swatches',
}: {
  colors: readonly string[]
  className?: string
}) => (
  <span
    className={className}
    aria-hidden="true">
    {colors.map((color, index) => (
      <span
        key={`${color}-${index}`}
        style={{ background: color }}
      />
    ))}
  </span>
)
