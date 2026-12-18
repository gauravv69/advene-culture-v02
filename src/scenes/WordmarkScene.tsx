import type { SceneBuilder } from '../types'
import { at } from '../lib/timelineUtils'
import { SplitText } from '../lib/gsap'
export const WordmarkScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--oxblood)' }}>
    <div data-bg className="abs" style={{ inset: 0, background: 'var(--red)', clipPath: 'inset(0% 100% 0% 0%)' }} />
    <div data-g className="abs" style={{ left: 0, right: 0, top: '30%', height: 1, background: 'currentColor', color: 'var(--ivory)', transformOrigin: 'left', opacity: 0.5 }} />
    <div data-g className="abs" style={{ left: 0, right: 0, bottom: '30%', height: 1, background: 'currentColor', color: 'var(--ivory)', transformOrigin: 'right', opacity: 0.5 }} />
    <div className="abs" style={{ left: 'var(--edge)', right: 'var(--edge)', top: '50%', transform: 'translateY(-50%)' }}>
      <div data-mask className="mask"><h2 data-wm className="serif wm" style={{ color: 'var(--ivory)', textAlign: 'center' }}>ADVENE CULTURE</h2></div>
    </div>
    <p data-lab className="abs mono" style={{ left: 'var(--edge)', top: 'calc(30% - 24px)', color: 'var(--ivory)' }}>Baseline guide / cap height</p>
  </div>
)
export const buildWordmark: SceneBuilder = (c) => {
  const { tl, q } = c
  const split = SplitText.create(q('[data-wm]')[0], { type: 'chars' })
  tl.fromTo(q('[data-mask]'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.25 * c.dur, ease: 'none' }, at(c, 0))
  tl.fromTo(split.chars, { yPercent: 110 }, { yPercent: 0, stagger: 0.02 * c.dur, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.05))
  tl.fromTo(q('[data-wm]'), { letterSpacing: '-0.08em' }, { letterSpacing: '0em', duration: 0.4 * c.dur, ease: 'none' }, at(c, 0))
  tl.fromTo(q('[data-g]'), { scaleX: 0 }, { scaleX: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.2))
  tl.to(q('[data-bg]'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.4))
  tl.to(q('[data-wm]'), { color: '#280505', scale: 1.04, duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.4))
  tl.to(q('[data-g],[data-lab]'), { color: '#280505', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.45))
  tl.to(q('[data-bg]'), { backgroundColor: '#280505', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.8))
  tl.to(q('[data-wm]'), { color: '#FF3038', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.8))
}
