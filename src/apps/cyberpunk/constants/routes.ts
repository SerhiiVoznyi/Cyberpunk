/** The Map: the artbook's root, relative to its mount point like every artbook path. */
export const MAP_PATH = '/'

/** Old artbook paths that now live elsewhere in it. */
export const REDIRECTS: Readonly<Record<string, string>> = {
  '/home': MAP_PATH,
  '/identity': '/profile',
  '/dossier': '/experience',
  '/uplink': '/contact',
}

/** Chapters that moved, with their child pages: `/games/:slug` lands on `/experience/games/:slug`. */
export const MOVED: Readonly<Record<string, string>> = {
  '/applications': '/experience/applications',
  '/games': '/experience/games',
}

/** Read mode's suffix after an entry's path. */
export const READ_MODE_SUFFIX = '/read'

/** Journal entries are logged and drawn on the map as `<prefix>:<slug>`. */
export const ENTRY_ID_PREFIX = 'post'

/** The server endpoint that echoes the client's address (server.js, plugins/client-address.ts). */
export const CLIENT_ADDRESS_API = 'api/client'
