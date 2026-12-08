import { useCanonical } from '@landing/components/page-meta/use-canonical'
import { useMetaDescription } from '@landing/components/page-meta/use-meta-description'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { HOME_META } from '@landing/content/home'

import { HomeApproach } from './home-approach'
import { HomeContact } from './home-contact'
import { HomeHero } from './home-hero'
import { HomeProof } from './home-proof'
import { HomeServices } from './home-services'
import { HomeWork } from './home-work'
import { HomeWriting } from './home-writing'

export const HomePage = () => {
  useMetaDescription(HOME_META.description)
  useCanonical('/')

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
