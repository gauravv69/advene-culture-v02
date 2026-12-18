import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
import { SplitText } from '../lib/gsap'
import { brand } from '../config/brand.config'
export const OutroScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--red)' }}>
    <div data-bg className="abs" style={{ inset: 0, background: 'var(--black)', opacity: 0 }} />
    <div className="abs" style={{ inset: 0, display: 'grid', placeItems: 'center' }}><div className="mask"><h2 data-mi className="serif" style={{ fontSize: 'clamp(48px,14vw,300px)', color: 'var(--black)', textAlign: 'center' }}>MAKE IT MATTER.</h2></div></div>
    <div data-fin className="abs" style={{ left: 'var(--edge)', right: 'var(--edge)', top: '50%', transform: 'translateY(-60%)' }}><h2 data-wm className="serif wm" style={{ color: 'var(--ivory)', textAlign: 'center' }}>ADVENE CULTURE</h2></div>
    <div data-sup className="abs mono" style={{ left: 0, right: 0, bottom: 'calc(var(--edge)*4.4)', textAlign: 'center', color: 'var(--ivory)' }}>
      <p>Independent by design.</p><p>Creative by culture.</p>
      <p style={{ marginTop: 14 }}><a data-cta href={brand.contact.whatsapp} target="_blank" rel="noreferrer" style={{ pointerEvents: 'auto', color: 'var(--red)', border: '1px solid var(--red)', padding: '10px 18px' }}>Start a project enquiry</a></p>
    </div>
  </div>
)
export const buildOutro: SceneBuilder = (c) => {
  const { tl, q } = c
  const s = SplitText.create(q('[data-mi]')[0], { type: 'chars' })
  gsap.set(q('[data-fin],[data-sup]'), { autoAlpha: 0 })
  tl.fromTo(s.chars, { yPercent: 110 }, { yPercent: 0, stagger: 0.01 * c.dur, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.05))
  tl.to(q('[data-mi]'), { scale: 1.5, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.25))
  tl.to(q('[data-bg]'), { opacity: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.45))
  tl.to(q('[data-mi]'), { autoAlpha: 0, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.5))
  tl.to(q('[data-fin]'), { autoAlpha: 1, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.58))
  tl.fromTo(q('[data-wm]'), { scale: 0.92 }, { scale: 1, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.58))
  tl.to(q('[data-sup]'), { autoAlpha: 1, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.8))
}
