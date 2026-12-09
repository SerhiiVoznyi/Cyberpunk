import '@mantine/core/styles/baseline.css'
import '@mantine/core/styles/default-css-variables.css'
import '@mantine/core/styles/global.css'
import '@mantine/core/styles/Tooltip.css'
import '@mantine/core/styles/VisuallyHidden.css'
import './styles/variables.sass'
import './styles/base.sass'
import './lib/sheet-stack/sheet-stack.sass'
import './lib/spread-transition/spread-transition.sass'
import './styles/content.sass'
import './app.sass'

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useMatch,
  useParams,
} from 'react-router-dom'
import { createTheme, MantineProvider } from '@mantine/core'

import { DisclaimerPanel } from './components/disclaimer-panel/disclaimer-panel'
import { ReaderShell } from './components/reader-shell/reader-shell'
import { NETWATCH } from './content/netwatch'
import { entryPath, READ_MODE_ROUTE } from './content/spreads'
import { AudioProvider } from './lib/audio'
import { ReaderProvider, useBlackwallGate, useBreachGate } from './lib/reader'
import { BlackwallLockdown, ReadModePage } from './pages'
import { AppRouter } from './router'

const theme = createTheme({
  fontFamily: "'Source Sans 3', system-ui, sans-serif",
  fontFamilyMonospace: "'Share Tech Mono', ui-monospace, monospace",
  headings: { fontFamily: "'Chakra Petch', 'Source Sans 3', sans-serif" },
  primaryColor: 'yellow',
  defaultRadius: 0,
})

const Artbook = () => (
  <ReaderProvider>
    <AudioProvider>
      <ReaderShell
        renderSpread={(location, locked) => (
          <AppRouter
            location={location}
            locked={locked}
          />
        )}
      />
      <div
        className="app-grain"
        aria-hidden="true"
      />
    </AudioProvider>
  </ReaderProvider>
)

// Read mode skips the shell and its turn, so a locked entry sends the reader to its riddle.
const ReadModeRoute = () => {
  const { slug = '' } = useParams()
  const { isLocked } = useBreachGate()
  const article = entryPath(slug)

  return isLocked(article) ? (
    <Navigate
      to={article}
      replace
    />
  ) : (
    <ReadModePage />
  )
}

// Read mode is a plain document outside the artbook: no reader chrome, sheets or page turns.
// Past the Netwatch warning the Blackwall replaces the Netwatch route; the rest of the site stays open.
const Site = () => {
  const { breached } = useBlackwallGate()
  const onNetwatch = useMatch(NETWATCH.path) !== null

  if (breached && onNetwatch) return <BlackwallLockdown />

  return (
    <>
      <Routes>
        <Route
          path={READ_MODE_ROUTE}
          element={<ReadModeRoute />}
        />
        <Route
          path="*"
          element={<Artbook />}
        />
      </Routes>
      <DisclaimerPanel />
    </>
  )
}

type CyberpunkAppProps = {
  /** The URL prefix the platform mounts the artbook under; every route inside stays root-relative. */
  basename: string
}

export const CyberpunkApp = ({ basename }: CyberpunkAppProps) => (
  <MantineProvider
    theme={theme}
    forceColorScheme="dark">
    <BrowserRouter basename={basename}>
      <Site />
    </BrowserRouter>
  </MantineProvider>
)
