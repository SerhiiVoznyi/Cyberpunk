/**
 * Runs `draw` in an animation frame on request, but only while `element` is on screen, so scroll
 * and pointer handlers can call `schedule` freely. `draw` returns true to ask for another frame.
 */
export class VisibleFrameLoop {
  private frame = 0
  private visible = false
  private readonly observer: IntersectionObserver

  constructor(
    element: Element,
    private readonly draw: () => boolean,
  ) {
    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting
      this.schedule()
    })
    this.observer.observe(element)
  }

  readonly schedule = () => {
    if (!this.frame && this.visible) this.frame = requestAnimationFrame(this.run)
  }

  private readonly run = () => {
    this.frame = 0
    if (this.draw()) this.schedule()
  }

  dispose() {
    this.observer.disconnect()
    cancelAnimationFrame(this.frame)
    this.frame = 0
  }
}
