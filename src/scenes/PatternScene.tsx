import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
const N = 23
export const PatternScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--red)' }}>
    <div data-pat className="abs" style={{ left: 0, top: '50%', width: '100%', color: 'var(--black)' }} aria-hidden="true">
      {Array.from({ length: N }, (_, i) => (
        <div key={i} data-prow className="serif" style={{ fontSize: '18vw', lineHeight: 0.95, whiteSpace: 'nowrap', width: 'max-content', marginLeft: '-60vw' }}>
          {Array.from({ length: 5 }, () => 'ADVENE CULTURE ').join('')}
        </div>
      ))}
    </div>
    <h2 className="sr-only" style={{ position: 'absolute', left: -9999 }}>ADVENE CULTURE</h2>
  </div>
)
export const buildPattern: SceneBuilder = (c) => {
  const { tl, q } = c
  const rows = q('[data-prow]') as HTMLElement[]
  const wrap = q('[data-pat]')[0] as HTMLElement
  gsap.set(wrap, { yPercent: -50, transformOrigin: '50% 50%' })
  const mid = (N - 1) / 2
  rows.forEach((r, i) => {
    const d = i % 2 ? 1 : -1
    tl.fromTo(r, { x: d * -10 * 16 }, { x: d * 45 * 16 * (c.mobile ? 0.5 : 1), duration: c.dur, ease: 'none' }, at(c, 0))
    gsap.set(r, { opacity: 1 })
    void mid
  })
  tl.to(wrap, { scale: c.mobile ? 0.3 : 0.2, duration: 0.55 * c.dur, ease: 'none' }, at(c, 0.15))
  tl.fromTo(wrap, { filter: 'blur(0px)' }, { filter: 'blur(3px)', duration: 0.1 * c.dur, yoyo: true, repeat: 1, ease: 'none' }, at(c, 0.2))
  tl.to(q('[data-pat]'), { color: '#FF3038', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.6))
  tl.to(c.root, { backgroundColor: '#080808', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.6))
  tl.to(q('[data-pat]'), { color: '#280505', duration: 0.15 * c.dur, ease: 'none' }, at(c, 0.88))
}
