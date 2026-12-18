import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
import { PerspectiveMosaic } from '../components/animations/PerspectiveMosaic'
export const MosaicScene = ({ cols }: { cols: number }) => (
  <div className="scene" data-scene style={{ background: 'var(--black)' }}><PerspectiveMosaic cols={cols} /></div>
)
export const buildMosaic: SceneBuilder = (c) => {
  const { tl, q } = c
  const tiles = q('[data-tile]') as HTMLElement[]
  const grid = q('[data-grid]')[0]
  gsap.set(grid, { xPercent: -50, yPercent: -50 })
  const reveal = (t: HTMLElement) => {
    const x = +t.dataset.x!, y = +t.dataset.y!
    return Math.abs(x) >= Math.abs(y) ? (x > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)') : (y > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)')
  }
  const ring = (t: HTMLElement) => Math.max(Math.abs(+t.dataset.x!), Math.abs(+t.dataset.y!))
  const maxR = Math.max(...tiles.map(ring))
  tiles.forEach((t) => {
    const r = ring(t); if (r === 0) return
    gsap.set(t, { clipPath: reveal(t) })
    const start = 0.12 + (r - 1) * (0.5 / maxR)
    tl.to(t, { clipPath: 'inset(0 0 0 0)', duration: 0.1 * c.dur, ease: 'none' }, at(c, start))
  })
  tl.to(grid, { scale: 0.9, duration: 0.12 * c.dur, ease: 'none' }, at(c, 0))
  tl.to(grid, { scale: c.mobile ? 0.4 : 0.34, duration: 0.4 * c.dur, ease: 'none' }, at(c, 0.25))
  tl.to(grid, { rotateX: c.mobile ? 28 : 52, rotateY: c.mobile ? 0 : -10, rotateZ: c.mobile ? -8 : 18, z: -200, scale: c.mobile ? 0.24 : 0.2, duration: 0.35 * c.dur, ease: 'none' }, at(c, 0.55))
  tl.to(grid, { xPercent: -46, yPercent: -54, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.8))
}
