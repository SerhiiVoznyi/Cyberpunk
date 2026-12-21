import { VisuallyHidden } from '@mantine/core'

import { CHROME } from '@cyberpunk/content/chrome'
import type { ResetVisitsState } from '@cyberpunk/lib/reader'

/** Announces the arm and clear steps of a start-over control, whose label stays constant. */
export const ResetStatus = ({ state }: { state: ResetVisitsState }) => (
  <VisuallyHidden
    role="status"
    aria-live="polite">
    {CHROME.reset.status[state]}
  </VisuallyHidden>
)
