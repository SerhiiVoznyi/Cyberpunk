/**
 * Moves every heading in compiled post HTML by `by` levels, clamped to h1-h6. Compiled posts
 * start their sections at h3 (artbook sheets own h1 and h2); a page whose only heading above the
 * body is its h1 shifts by -1. Only for first-party post HTML, never for remote markup.
 */
export const shiftHeadings = (html: string, by: number) =>
  by === 0
    ? html
    : html.replace(
        /<(\/?)h([1-6])(?=[\s>])/g,
        (_match, slash: string, level: string) =>
          `<${slash}h${Math.min(6, Math.max(1, Number(level) + by))}`,
      )
