import type { Locale } from './locale'

/**
 * One language's text at a time. The platform awaits `load` before it imports an app, so content
 * modules can call `get` while they evaluate and visitors download only the language they read.
 */
export const messageStore = <T>(
  loaders: Readonly<Record<Locale, () => Promise<{ default: T }>>>,
) => {
  let loaded: T | null = null
  return {
    load: async (locale: Locale) => {
      loaded = (await loaders[locale]()).default
    },
    get: (): T => {
      if (!loaded) throw new Error('[i18n] Text was read before its language was loaded')
      return loaded
    },
  }
}
