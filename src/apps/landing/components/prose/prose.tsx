import './prose.sass'

import { shiftHeadings } from '@/shared/posts'

type ProseProps = {
  /** Compiled first-party post HTML; never pass remote or user-supplied markup. */
  html: string
}

// Compiled posts start their sections at h3; under a page h1 they read as h2.
export const Prose = ({ html }: ProseProps) => (
  <div
    className="prose-landing"
    dangerouslySetInnerHTML={{ __html: shiftHeadings(html, -1) }}
  />
)
