// Shared by the build-time indexer and the client, so a query splits exactly like the index did.
const STOP_WORDS = new Set(
  [
    'a an and are as at be by for from in is it of on or the to with without',
    'na do od za ze sie jest oraz dla przez nie jak co po bez',
    'на до від за та що як не для із зі про без або чи це по',
  ].flatMap((words) => words.split(' ')),
)

/** An apostrophe inside a Ukrainian word is part of it: `здоров'я` is one word. */
const CYRILLIC_APOSTROPHE = /(?<=\p{Script=Cyrillic})['’ʼ](?=\p{Script=Cyrillic})/gu

export const tokenize = (text: string) =>
  text
    .toLowerCase()
    .replace(CYRILLIC_APOSTROPHE, '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    // Unlike the other Polish letters, ł does not decompose into a base letter and an accent.
    .replace(/ł/g, 'l')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token))

const TAG_PREFIX = 'tag:'

/** An exact tag marker in the search index, so a search can be narrowed to one tag. */
export const tagToken = (key: string) => `${TAG_PREFIX}${key}`

/** Shards are files, so letters outside ASCII are written as code points: `ар` is `u430-440`. */
const fileSafe = (prefix: string) =>
  /^[a-z0-9]+$/.test(prefix)
    ? prefix
    : `u${[...prefix].map((char) => char.codePointAt(0)?.toString(16)).join('-')}`

/** Search shards are keyed by a token's first two characters; each tag marker gets its own. */
export const shardOf = (token: string) =>
  token.startsWith(TAG_PREFIX)
    ? `tag-${token.slice(TAG_PREFIX.length)}`
    : fileSafe([...token].slice(0, 2).join(''))

/** Positions kept per token, newest first; older matches are dropped from the index. */
export const TOKEN_POSITION_CAP = 2000
