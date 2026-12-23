/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

import { clientAddress } from './plugins/client-address'
import { journal } from './plugins/journal/index'
import { localizedHtml } from './plugins/localized-html'
import { siteIndex } from './plugins/site-index'

const config = defineConfig({
  plugins: [react(), journal(), localizedHtml(), siteIndex(), clientAddress()],
  resolve: {
    tsconfigPaths: true,
  },
  optimizeDeps: {
    include: ['react-router-dom'],
  },
  test: {
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.test.ts', 'plugins/**/*.test.ts'],
  },
})

export default config
