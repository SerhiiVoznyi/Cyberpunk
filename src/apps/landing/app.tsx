import '@mantine/core/styles/baseline.css'
import '@mantine/core/styles/default-css-variables.css'
import '@mantine/core/styles/global.css'
import '@mantine/core/styles/UnstyledButton.css'
import '@mantine/core/styles/ActionIcon.css'
import '@mantine/core/styles/Paper.css'
import '@mantine/core/styles/Overlay.css'
import '@mantine/core/styles/ModalBase.css'
import '@mantine/core/styles/CloseButton.css'
import '@mantine/core/styles/Modal.css'
import '@mantine/core/styles/Drawer.css'
import './styles/fonts.sass'
import './styles/variables.sass'
import './styles/base.sass'

import { preload } from 'react-dom'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { MantineProvider } from '@mantine/core'

import { blogPostPath } from '@/shared/constants/routes'
import { ScrollToTop } from '@landing/components/scroll-to-top/scroll-to-top'
import { FONT_LATIN } from '@landing/constants/assets'
import { ROUTES } from '@landing/constants/routes'
import { MANTINE_THEME } from '@landing/constants/ui'
import { LandingThemeProvider } from '@landing/lib/theme/theme-provider'
import { BlogPage } from '@landing/pages/blog/blog'
import { HomePage } from '@landing/pages/home/home'
import { NotFoundPage } from '@landing/pages/not-found/not-found'
import { PostPage } from '@landing/pages/post/post'

// Links to the artbook's old Read mode (`/blog/:slug/read`) open the plain landing post instead.
const ReadModeRedirect = () => {
  const { slug = '' } = useParams()
  return (
    <Navigate
      to={blogPostPath(slug)}
      replace
    />
  )
}

type LandingAppProps = {
  /** The language prefix the platform mounts the app under; empty in English. */
  basename: string
}

export const LandingApp = ({ basename }: LandingAppProps) => {
  preload(FONT_LATIN, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  return (
    <MantineProvider
      theme={MANTINE_THEME}
      defaultColorScheme="auto">
      <LandingThemeProvider>
        <BrowserRouter basename={basename}>
          <ScrollToTop />
          <Routes>
            <Route
              path={ROUTES.home}
              element={<HomePage />}
            />
            <Route
              path={ROUTES.blog}
              element={<BlogPage />}
            />
            <Route
              path={ROUTES.post}
              element={<PostPage />}
            />
            <Route
              path={ROUTES.readMode}
              element={<ReadModeRedirect />}
            />
            <Route
              path={ROUTES.notFound}
              element={<NotFoundPage />}
            />
          </Routes>
        </BrowserRouter>
      </LandingThemeProvider>
    </MantineProvider>
  )
}
