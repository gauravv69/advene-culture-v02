import { assets } from '../data/assets'
import type { SceneBuilder } from '../types'
import { at, gsap, pad } from '../lib/timelineUtils'
const captions = ['Website Development', 'Social Media Management', 'PR & Digital Strategy', 'Creative Content Production', 'Editorial Portrait']
export const EditorialScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--black)', color: 'var(--ivory)' }}>
    <h2 data-l className="abs serif" style={{ left: 'var(--edge)', top: '50%', fontSize: 'clamp(28px,6vw,110px)', transform: 'translateY(-50%)', zIndex: 2 }}>THE IDEA.</h2>
    <h2 data-r className="abs serif" style={{ right: 'var(--edge)', top: '50%', fontSize: 'clamp(28px,6vw,110px)', transform: 'translateY(-50%)', zIndex: 2, textAlign: 'right' }}>THE IMPACT.</h2>
    <div data-frame className="abs" style={{ left: '50%', top: '50%', width: 'var(--fw)', height: 'var(--fh)', overflow: 'hidden' }}>
      {assets.editorial.map((a, i) => (<img key={a.src} data-img src={a.src} alt={a.alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} loading={i < 2 ? 'eager' : 'lazy'} />))}
    </div>
    <div className="abs mono" style={{ left: '50%', bottom: 'calc(var(--edge)*3.2)', transform: 'translateX(-50%)', textAlign: 'center' }}>
      <div style={{ position: 'relative', height: '1.5em', width: '30ch' }}>
        {captions.map((t, i) => (<span key={t} data-cap style={{ position: 'absolute', inset: 0 }}>{pad(i + 1)} / 05 — {t}</span>))}
      </div>
    </div>
  </div>
)
export const buildEditorial: SceneBuilder = (c) => {
  const { tl, q } = c
  const I = q('[data-img]'), C = q('[data-cap]')
  gsap.set(q('[data-frame]'), { xPercent: -50, yPercent: -50 })
  gsap.set(I.slice(1), { clipPath: 'inset(100% 0 0 0)' })
  gsap.set(C.slice(1), { autoAlpha: 0 })
  tl.fromTo(q('[data-frame]'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.08 * c.dur, ease: 'none' }, at(c, 0))
  tl.fromTo(q('[data-l]'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.08))
  tl.fromTo(q('[data-r]'), { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.14))
  const step = 0.8 / 4
  for (let i = 1; i < 5; i++) {
    const s = 0.2 + (i - 1) * step
    tl.to(I[i], { clipPath: 'inset(0% 0 0 0)', duration: 0.1 * c.dur, ease: 'none' }, at(c, s))
    tl.fromTo(I[i], { scale: 1.15 }, { scale: 1, duration: step * c.dur, ease: 'none' }, at(c, s))
    tl.to(C[i - 1], { autoAlpha: 0, duration: 0.02 * c.dur }, at(c, s + 0.05)).to(C[i], { autoAlpha: 1, duration: 0.02 * c.dur }, at(c, s + 0.05))
  }
  tl.to(q('[data-l]'), { xPercent: -12, duration: 0.8 * c.dur, ease: 'none' }, at(c, 0.2))
  tl.to(q('[data-r]'), { xPercent: 12, duration: 0.8 * c.dur, ease: 'none' }, at(c, 0.2))
  tl.to(q('[data-frame]'), { scale: 1.06, duration: 0.8 * c.dur, ease: 'none' }, at(c, 0.2))
}
