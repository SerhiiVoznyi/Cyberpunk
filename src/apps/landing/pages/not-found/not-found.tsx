import { NotFoundContent } from '@landing/components/not-found-content/not-found-content'
import { PageShell } from '@landing/components/page-shell/page-shell'

export const NotFoundPage = () => (
  <PageShell className="not-found-page">
    <NotFoundContent />
  </PageShell>
)
