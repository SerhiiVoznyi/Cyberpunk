import './not-found.sass'

import { Link } from 'react-router-dom'

import { PageShell } from '@landing/components/page-shell/page-shell'

type NotFoundContentProps = {
  title?: string
  text?: string
}

/** The not-found body, also shown in place of a post that does not exist. */
export const NotFoundContent = ({
  title = 'Page not found',
  text = 'The page you are looking for does not exist or has moved.',
}: NotFoundContentProps) => (
  <div className="not-found landing-column">
    <title>{`${title} — Serhii Voznyi`}</title>
    <p className="not-found__code">404</p>
    <h1 className="not-found__title">{title}</h1>
    <p className="not-found__text">{text}</p>
    <div className="not-found__actions">
      <Link
        to="/"
        className="landing-button landing-button--primary">
        Back to the home page
      </Link>
      <Link
        to="/blog"
        className="landing-button landing-button--secondary">
        Read the blog
      </Link>
      <a
        href="/cyberpunk"
        className="landing-button landing-button--secondary">
        Open the Cyberpunk edition
      </a>
    </div>
  </div>
)

export const NotFoundPage = () => (
  <PageShell className="not-found-page">
    <NotFoundContent />
  </PageShell>
)
