import './blackwall.sass'
import './blackwall.mobile.sass'

import { DEPTH } from '@cyberpunk/constants/depth'
import { useDecorated } from '@cyberpunk/lib/reader'
import { Plate } from '@cyberpunk/lib/sheet-stack'

/** The wall itself: code streams, a scan band and glitch slices over the plate. Decorative. */
export const WallBackdrop = () => {
  const decorated = useDecorated()
  return (
  <Plate
    depth={DEPTH.themeBackdrop}
    className="wall-backdrop">
    <div
      className="wall-backdrop__fx"
      aria-hidden="true">
      <span className="wall-backdrop__streams" />
      {decorated && (
        <>
          <span className="wall-backdrop__scan" />
          <span className="wall-backdrop__slice" />
          <span className="wall-backdrop__slice wall-backdrop__slice--late" />
        </>
      )}
      <span className="wall-backdrop__vignette" />
    </div>
  </Plate>
  )
}
