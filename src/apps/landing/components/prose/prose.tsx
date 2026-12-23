import './prose.sass'

import { shiftHeadings } from '@/shared/posts'

type ProseProps = {
  /** Compiled first-party post HTML; never pass remote or user-supplied markup. */
  html: string
  /** The text's language, when it differs from the page's. */
  lang?: string
}

// Compiled posts start their sections at h3; under a page h1 they read as h2.
export const Prose = ({ html, lang }: ProseProps) => (
  <div
    className="prose-landing"
    lang={lang}
    dangerouslySetInnerHTML={{ __html: shiftHeadings(html, -1) }}
  />
)
