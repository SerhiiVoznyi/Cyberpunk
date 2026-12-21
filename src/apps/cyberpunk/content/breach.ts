import { normalizePath } from './paths'

/**
 * Routes that open only after the reader cracks the breach. A rule is one of:
 * - an exact path: '/contact';
 * - '/prefix/*', everything under it but not the path itself ('/blog/*' guards every entry,
 *   not the Journal);
 * - '/prefix/**', the path and everything under it ('/experience/**' guards Experience,
 *   Applications, Games and every item under them).
 * One solve opens a whole rule. This is a game gate, not access control: the content of every
 * route still ships to the client.
 */
const PROTECTED_ROUTES: readonly string[] = ['/contact', '/experience/**']

/** The riddle's phrasing: status lines, readout labels and the pick rules. */
export const BREACH_COPY = {
  status: {
    solved: 'Sequence landed. Access granted.',
    timeout: 'Time ran out. The ICE held.',
    buffer: 'Buffer full without the sequence. The ICE held.',
    ready: (seconds: number) =>
      `Pick a code in the top row. The ${seconds} second clock starts on your first pick.`,
    running: (filled: number, buffer: number, codes: string, line: string) =>
      `Buffer ${filled} of ${buffer}: ${codes}. Next, a code in ${line}.`,
    hurry: (seconds: number) => ` ${seconds} seconds left.`,
  },
  matrix: 'Code matrix',
  sequence: 'Sequence',
  sequenceList: 'Sequence to land',
  buffer: 'Buffer',
  bufferList: (filled: number, buffer: number) => `Buffer, ${filled} of ${buffer} filled`,
  timer: 'Breach time',
  retry: 'Retry',
  retryNote: '// new matrix',
  regen: 'New matrix',
  granted: 'Access granted',
  landed: ', landed',
  next: ', next to land',
  highlight: ', highlight it in the matrix',
  cell: (row: number, col: number, code: string, state: '' | 'picked' | 'highlighted') =>
    `Row ${row}, column ${col}, code ${code}${state ? `, ${state}` : ''}`,
  rules: [
    'Your first pick comes from the top row. The sequence rarely starts there, so spend the buffer’s spare slots lining it up.',
    'Each pick switches direction: after a row, pick from the column through that code, then from the row through the next one, and so on.',
    'Picking the same code twice in a row takes no buffer slot, so a repeat lets you turn without spending one.',
    'Land the whole sequence, in order and in one unbroken run, before the buffer fills or the clock runs out.',
  ],
} as const

const matches = (rule: string, pathname: string) => {
  if (rule.endsWith('/**')) {
    const base = rule.slice(0, -3)
    return pathname === base || pathname.startsWith(`${base}/`)
  }
  if (rule.endsWith('/*')) {
    const base = rule.slice(0, -2)
    return pathname.startsWith(`${base}/`)
  }
  return pathname === normalizePath(rule)
}

/** The rule guarding a path, or null. The Map ('/') is never protected: start-over lives there. */
export const protectedRuleFor = (pathname: string): string | null => {
  const path = normalizePath(pathname)
  if (path === '/') return null
  return PROTECTED_ROUTES.find((rule) => matches(rule, path)) ?? null
}
