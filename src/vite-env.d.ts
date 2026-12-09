/// <reference types="vite/client" />

declare module 'virtual:journal-manifest' {
  const manifest: import('./shared/posts/posts.types').JournalManifest
  export default manifest
}
