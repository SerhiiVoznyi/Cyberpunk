/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

import { clientAddress } from './plugins/client-address'
import { journal } from './plugins/journal/index'
import { siteIndex } from './plugins/site-index'

const config = defineConfig({
  plugins: [react(), journal(), siteIndex(), clientAddress()],
  resolve: {
    tsconfigPaths: true,
  },
  optimizeDeps: {
    include: ['react-router-dom'],
  },
  test: {
    include: ['src/**/*.test.ts', 'plugins/**/*.test.ts'],
  },
})

export default config
