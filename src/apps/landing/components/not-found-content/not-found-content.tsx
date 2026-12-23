import './not-found-content.sass'

import { Link } from 'react-router-dom'

import { BLOG_PATH, CYBERPUNK_BASE } from '@/shared/constants/routes'
import { localHref } from '@/shared/i18n/active-locale'
import { pageTitle } from '@/shared/site'
import { HOME_PATH } from '@landing/constants/routes'
import { NOT_FOUND } from '@landing/content/blog'
import { COMMON } from '@landing/content/common'

type NotFoundContentProps = {
  title?: string
  text?: string
}

/** The not-found body, also shown in place of a post that does not exist. */
export const NotFoundContent = ({
  title = NOT_FOUND.title,
  text = NOT_FOUND.text,
}: NotFoundContentProps) => (
  <div className="not-found landing-column">
    <title>{pageTitle(title)}</title>
    <p className="not-found__code">{NOT_FOUND.code}</p>
    <h1 className="not-found__title">{title}</h1>
    <p className="not-found__text">{text}</p>
    <div className="not-found__actions">
      <Link
        to={HOME_PATH}
        className="landing-button landing-button--primary">
        {NOT_FOUND.home}
      </Link>
      <Link
        to={BLOG_PATH}
        className="landing-button landing-button--secondary">
        {NOT_FOUND.blog}
      </Link>
      <a
        href={localHref(CYBERPUNK_BASE)}
        className="landing-button landing-button--secondary">
        {COMMON.edition}
      </a>
    </div>
  </div>
)
