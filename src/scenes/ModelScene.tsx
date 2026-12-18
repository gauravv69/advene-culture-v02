import { assets } from '../data/assets'
import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
export const ModelScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--red)' }}>
    <div data-ivory className="abs" style={{ inset: 0, background: 'var(--ivory)', clipPath: 'inset(0% 100% 0% 0%)' }} />
    <div data-a className="abs serif bigA" aria-hidden="true" style={{ color: 'var(--oxblood)' }}>A</div>
    <img data-model className="abs" src={assets.model} alt="" style={{ height: '100svh', left: '50%', bottom: 0 }} />
    <h2 data-t1 className="abs serif" style={{ left: 'var(--edge)', top: '18%', fontSize: 'clamp(40px,9vw,170px)', color: 'var(--ivory)', mixBlendMode: 'difference' }}>CREATIVITY</h2>
    <h2 data-t2 className="abs serif" style={{ right: 'var(--edge)', bottom: '16%', fontSize: 'clamp(40px,9vw,170px)', color: 'var(--ivory)', mixBlendMode: 'difference', textAlign: 'right' }}>WITH CULTURE</h2>
    <p className="abs mono" data-t3 style={{ left: '50%', top: '50%', transform: 'translateX(120px)' }}>At its core.</p>
    <div data-oxb className="abs" style={{ inset: 0, background: 'var(--oxblood)', clipPath: 'inset(0% 0% 100% 0%)' }} />
  </div>
)
export const buildModel: SceneBuilder = (c) => {
  const { tl, q } = c
  gsap.set(q('[data-a]'), { xPercent: -50, yPercent: -50, scale: 1.7 })
  gsap.set(q('[data-model]'), { xPercent: -46 })
  tl.to(q('[data-model]'), { xPercent: -140, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0))
  tl.to(q('[data-a]'), { scale: 0.7, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0))
  tl.to(q('[data-ivory]'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.2))
  tl.fromTo(q('[data-t1],[data-t2]'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.15 * c.dur, stagger: 0.08 * c.dur, ease: 'none' }, at(c, 0.25))
  tl.to(q('[data-model]'), { xPercent: 40, duration: 0.4 * c.dur, ease: 'none' }, at(c, 0.3))
  tl.to(q('[data-a]'), { scale: 1.3, rotate: -6, duration: 0.4 * c.dur, ease: 'none' }, at(c, 0.3))
  tl.to(q('[data-oxb]'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.62))
  tl.to(q('[data-model]'), { xPercent: -50, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.8))
  tl.to(q('[data-t1],[data-t2],[data-t3],[data-a],[data-model]'), { autoAlpha: 0, duration: 0.08 * c.dur, ease: 'none' }, at(c, 0.92))
}
