import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
const cols = [['var(--red)', 'var(--ivory)'], ['var(--black)', 'var(--red)'], ['var(--oxblood)', 'var(--ivory)']]
export const SplitPanelScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--oxblood)' }}>
    {cols.map(([bg, fg], i) => (
      <div key={i} data-panel className="abs" style={{ top: 0, bottom: 0, left: `${i * 33.333}%`, width: '33.4%', background: bg, color: fg, overflow: 'hidden' }}>
        <div data-pa className="abs serif" aria-hidden="true" style={{ fontSize: '70svh', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>A</div>
        <p data-pw className="abs mono" style={{ left: 'var(--edge)', bottom: 'calc(var(--edge)*3)' }}>Advene<br />Culture</p>
      </div>
    ))}
    <div data-wm className="abs serif wm" style={{ left: '50%', top: '50%', color: 'var(--ivory)', transform: 'translate(-50%,-50%)', opacity: 0 }} aria-hidden="true">ADVENE CULTURE</div>
  </div>
)
export const buildSplit: SceneBuilder = (c) => {
  const { tl, q } = c
  const P = q('[data-panel]') as HTMLElement[]
  const dirs = [-1, 1, -1]
  gsap.set(q('[data-wm]'), { xPercent: -50, yPercent: -50 })
  tl.fromTo(P, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', stagger: 0.05 * c.dur, duration: 0.15 * c.dur, ease: 'none' }, at(c, 0))
  P.forEach((p, i) => {
    tl.fromTo(p, { yPercent: 0 }, { yPercent: 22 * dirs[i], duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.2))
    tl.fromTo(p.querySelector('[data-pa]'), { scale: 0.7 }, { scale: 1.4 + i * 0.2, rotate: dirs[i] * 8, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.15))
  })
  tl.fromTo(P, { filter: 'blur(0px)' }, { filter: 'blur(4px)', duration: 0.1 * c.dur, yoyo: true, repeat: 1, ease: 'none' }, at(c, 0.2))
  tl.to(P[0], { backgroundColor: '#F4F1EB', color: '#FF3038', duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.5))
  tl.to(P[1], { backgroundColor: '#FF3038', color: '#080808', duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.5))
  tl.to(P, { yPercent: 0, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.6))
  tl.to(q('[data-wm]'), { opacity: 1, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.7))
  tl.to(P, { backgroundColor: '#280505', color: '#280505', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.8))
}
