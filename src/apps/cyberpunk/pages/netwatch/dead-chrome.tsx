import { cssVars } from '@/shared/dom/style'
import { DEAD_CHROME } from '@cyberpunk/content/netwatch'

/** The reader's chrome, dead: labels flicker and slip, nothing answers. */
export const DeadChrome = () => (
  <>
    <div
      className="blackwall-lockdown__chrome"
      aria-hidden="true">
      <span className="blackwall-lockdown__brand">S·V // ARTB██K</span>
      <span className="blackwall-lockdown__links">
        {DEAD_CHROME.map((label, index) => (
          <span
            key={label}
            style={cssVars({ '--i': index })}>
            {label}
          </span>
        ))}
      </span>
      <span className="blackwall-lockdown__status">NO CARRIER</span>
    </div>
    <div
      className="blackwall-lockdown__chrome blackwall-lockdown__chrome--bottom"
      aria-hidden="true">
      <span>// ████ LOST</span>
      <span className="blackwall-lockdown__links">
        <span style={cssVars({ '--i': 1 })}>SPREAD -- OF ██</span>
        <span style={cssVars({ '--i': 3 })}>◄◄ ▌▌ ►►</span>
      </span>
    </div>
  </>
)
