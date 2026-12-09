import './page-shell.sass'

import type { ReactNode } from 'react'

import { BackToTop } from '../back-to-top/back-to-top'
import { SiteFooter } from '../site-footer/site-footer'
import { SiteHeader } from '../site-header/site-header'

type PageShellProps = {
  children: ReactNode
  className?: string
}

/** Header, one `main` landmark and the footer: the frame every landing page shares. */
export const PageShell = ({ children, className }: PageShellProps) => (
  <div className="landing-page">
    <SiteHeader />
    <main className={className}>{children}</main>
    <SiteFooter />
    <BackToTop />
  </div>
)
