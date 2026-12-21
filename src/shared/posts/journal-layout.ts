// The compiled journal's file layout, shared by the build plugin that writes the files and the
// client that fetches them. Node-free and DOM-free, so both sides can import it.

/** The output folder under the site root. */
export const JOURNAL_DIR = 'journal'

export const indexFile = (page: number) => `index/p-${page}.json`
export const tagFile = (key: string, page: number) => `tags/${key}/p-${page}.json`
export const monthFile = (month: string, page: number) => `months/${month}/p-${page}.json`
export const searchFile = (shard: string) => `search/${shard}.json`
export const postFile = (slug: string) => `posts/${slug}.json`
export const TAG_INDEX_FILE = 'tags.json'
