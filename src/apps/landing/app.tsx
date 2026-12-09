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
import { createTheme, MantineProvider } from '@mantine/core'

import { ScrollToTop } from './components/scroll-to-top/scroll-to-top'
import { LandingThemeProvider } from './lib/theme/theme-provider'
import { BlogPage } from './pages/blog/blog'
import { HomePage } from './pages/home/home'
import { NotFoundPage } from './pages/not-found/not-found'
import { PostPage } from './pages/post/post'

const FONT_LATIN =
  '/assets/fonts/plus-jakarta-sans/plus-jakarta-sans-latin-wght-normal.woff2'

const theme = createTheme({
  // The theme and the visitor's display settings choose the fonts (styles/variables.sass).
  fontFamily: 'var(--landing-font-body)',
  headings: { fontFamily: 'var(--landing-font-heading)' },
  primaryColor: 'cyan',
  defaultRadius: 'md',
})

// Links to the artbook's old Read mode (`/blog/:slug/read`) open the plain landing post instead.
const ReadModeRedirect = () => {
  const { slug = '' } = useParams()
  return (
    <Navigate
      to={`/blog/${encodeURIComponent(slug)}`}
      replace
    />
  )
}

export const LandingApp = () => {
  preload(FONT_LATIN, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  return (
    <MantineProvider
      theme={theme}
      defaultColorScheme="auto">
      <LandingThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route
              path="/"
              element={<HomePage />}
            />
            <Route
              path="/blog"
              element={<BlogPage />}
            />
            <Route
              path="/blog/:slug"
              element={<PostPage />}
            />
            <Route
              path="/blog/:slug/read"
              element={<ReadModeRedirect />}
            />
            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Routes>
        </BrowserRouter>
      </LandingThemeProvider>
    </MantineProvider>
  )
}
