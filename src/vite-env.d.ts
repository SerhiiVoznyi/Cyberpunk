/// <reference types="vite/client" />

declare module 'virtual:journal-manifests' {
  type Manifest = import('./shared/posts/posts.types').JournalManifest
  const loaders: Record<
    import('./shared/i18n/locale').Locale,
    () => Promise<{ default: Manifest }>
  >
  export default loaders
}
