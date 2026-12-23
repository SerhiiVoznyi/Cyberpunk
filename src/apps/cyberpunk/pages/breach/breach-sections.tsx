import { HazardRule } from '@cyberpunk/components'
import { BREACH_COPY } from '@cyberpunk/content/breach'
import { BreachRules } from '@cyberpunk/lib/breach'
import { useDecorated } from '@cyberpunk/lib/reader'

export const BreachManual = () => {
  const decorated = useDecorated()
  return (
    <>
      <p className="sheet-text sheet-text--lead">
        {BREACH_COPY.gateLead}
      </p>
      <BreachRules />
      {decorated && (
        <HazardRule
          tone="ink"
          className="breach__rule"
        />
      )}
      <p className="sheet-text">
        {BREACH_COPY.gateHint}
      </p>
    </>
  )
}
