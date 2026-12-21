import { type Location, Navigate, Route, Routes, useParams } from 'react-router-dom'

import { MAP_PATH, MOVED, REDIRECTS } from './constants/routes'
import { protectedRuleFor } from './content/breach'
import { NETWATCH } from './content/netwatch'
import { SPREADS } from './content/spreads'
import { useBreachGate } from './lib/reader'
import { BreachPage, NetwatchPage, SignalLostPage, SPREAD_PAGES } from './pages'

const MovedChild = ({ to }: { to: string }) => {
  const { slug = '' } = useParams()
  return (
    <Navigate
      to={`${to}/${encodeURIComponent(slug)}`}
      replace
    />
  )
}

type AppRouterProps = {
  location: Location
  /** The location's protected route is still locked: the riddle stands in for its page. */
  locked: boolean
}

export const AppRouter = ({ location, locked }: AppRouterProps) => {
  const { isLocked } = useBreachGate()
  const rule = protectedRuleFor(location.pathname)

  if (locked && rule) {
    return (
      <BreachPage
        rule={rule}
        pathname={location.pathname}
      />
    )
  }

  return (
    <Routes location={location}>
      {SPREADS.flatMap((spread) => {
        const pages = SPREAD_PAGES[spread.id]
        if (!pages) return []
        const routes = [
          <Route
            key={spread.id}
            path={spread.path}
            element={pages.page}
          />,
        ]
        if (pages.child) {
          routes.push(
            <Route
              key={`${spread.id}:child`}
              path={`${spread.path}/:slug`}
              element={pages.child}
            />,
          )
        }
        return routes
      })}
      {Object.entries(MOVED).map(([from, to]) => (
        <Route
          key={`${from}:child`}
          path={`${from}/:slug`}
          element={<MovedChild to={to} />}
        />
      ))}
      {Object.entries({ ...REDIRECTS, ...MOVED }).map(([from, to]) => (
        <Route
          key={from}
          path={from}
          element={
            <Navigate
              to={to}
              replace
            />
          }
        />
      ))}
      {/* Not a spread: the trap stays out of the reading order, the counter and the drawer. */}
      <Route
        path={NETWATCH.path}
        element={
          isLocked(NETWATCH.gate) ? (
            <Navigate
              to={MAP_PATH}
              replace
            />
          ) : (
            <NetwatchPage />
          )
        }
      />
      <Route
        path="*"
        element={<SignalLostPage />}
      />
    </Routes>
  )
}
