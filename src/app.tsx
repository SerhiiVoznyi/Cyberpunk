import { lazy, Suspense } from 'react'

import type { AppId } from './platform/resolve-app'
import { CYBERPUNK_BASE } from './shared/constants/routes'

// Each app loads on its own so its global styles never reach the other.
const CyberpunkApp = lazy(() =>
  import('./apps/cyberpunk/app').then((module) => ({ default: module.CyberpunkApp })),
)
const LandingApp = lazy(() =>
  import('./apps/landing/app').then((module) => ({ default: module.LandingApp })),
)

const App = ({ app }: { app: AppId }) => (
  <Suspense fallback={null}>
    {app === 'cyberpunk' ? <CyberpunkApp basename={CYBERPUNK_BASE} /> : <LandingApp />}
  </Suspense>
)

export default App
