/** The pointer's offset from the viewport centre, -1 to 1 on each axis. */
export const viewportOffset = (clientX: number, clientY: number) => ({
  x: (clientX / window.innerWidth) * 2 - 1,
  y: (clientY / window.innerHeight) * 2 - 1,
})
