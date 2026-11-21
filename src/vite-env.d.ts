/// <reference types="vite/client" />

declare module 'virtual:journal-manifest' {
  const manifest: import('./apps/cyberpunk/services/posts/posts.types').JournalManifest
  export default manifest
}
