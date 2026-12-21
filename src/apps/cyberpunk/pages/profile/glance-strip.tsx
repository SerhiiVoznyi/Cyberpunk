import { PROFILE } from '@cyberpunk/content/profile'

/** The profile at a glance: focus, toolchain, cloud and years in the field. */
export const GlanceStrip = () => (
  <dl className="glance-strip">
    {PROFILE.glance.map((item) => (
      <div key={item.label}>
        <dt>{item.label}</dt>
        <dd>{item.value}</dd>
      </div>
    ))}
  </dl>
)
