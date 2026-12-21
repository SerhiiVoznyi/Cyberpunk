import { HazardRule } from '@cyberpunk/components'
import { BreachRules } from '@cyberpunk/lib/breach'
import { useDecorated } from '@cyberpunk/lib/reader'

export const BreachManual = () => {
  const decorated = useDecorated()
  return (
    <>
      <p className="sheet-text sheet-text--lead">
        This route sits behind ICE. Land the sequence in the buffer to open it.
      </p>
      <BreachRules />
      {decorated && (
        <HazardRule
          tone="ink"
          className="breach__rule"
        />
      )}
      <p className="sheet-text">
        Press a sequence code to light its twins in the matrix and plan a route before the
        clock starts. The clock starts on your first pick. New matrix rolls a fresh one at
        any time, and Retry does the same if the ICE holds.
      </p>
    </>
  )
}
