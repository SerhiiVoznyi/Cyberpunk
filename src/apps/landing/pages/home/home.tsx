import { usePageMeta } from '@landing/components/page-meta/use-page-meta'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { HOME_PATH } from '@landing/constants/routes'
import { HOME_META } from '@landing/content/home'

import { HomeApproach } from './home-approach'
import { HomeContact } from './home-contact'
import { HomeHero } from './home-hero'
import { HomeProof } from './home-proof'
import { HomeServices } from './home-services'
import { HomeWork } from './home-work'
import { HomeWriting } from './home-writing'

export const HomePage = () => {
  usePageMeta({ description: HOME_META.description, path: HOME_PATH })

  return (
    <PageShell className="home">
      <title>{HOME_META.title}</title>
      <HomeHero />
      <HomeProof />
      <HomeWork />
      <HomeServices />
      <HomeApproach />
      <HomeWriting />
      <HomeContact />
    </PageShell>
  )
}
