import { assets } from '../data/assets'
import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
export const LetterScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--ivory)' }}>
    <div data-a className="abs serif bigA" aria-hidden="true">A</div>
    <img data-model className="abs" src={assets.model} alt="Illustrative fashion model silhouette (replace with transparent cutout)" style={{ height: '100svh', left: '50%', bottom: 0 }} />
    <p data-cap className="abs mono cap" style={{ left: 'var(--edge)', top: '38%' }}>Creativity with culture at its core.</p>
    <p data-cap className="abs mono cap" style={{ right: 'var(--edge)', top: '58%', textAlign: 'right' }}>Websites. Social. PR. Content.</p>
    <div data-wipe className="abs" style={{ inset: 0, background: 'var(--red)' }} />
  </div>
)
export const buildLetter: SceneBuilder = (c) => {
  const { tl, q } = c
  gsap.set(q('[data-a]'), { xPercent: -50, yPercent: -50 })
  gsap.set(q('[data-model]'), { xPercent: -50 })
  tl.fromTo(q('[data-a]'), { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.75 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0))
  tl.to(q('[data-a]'), { scale: 1.5, duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.2))
  tl.fromTo(q('[data-model]'), { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.25 * c.dur, ease: 'none' }, at(c, 0.45))
  tl.fromTo(q('[data-cap]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.04 * c.dur, duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.7))
  tl.to(q('[data-model]'), { xPercent: -46, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.7))
  tl.to(q('[data-a]'), { scale: 1.7, xPercent: -52, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.7))
  tl.fromTo(q('[data-wipe]'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.1 * c.dur, ease: 'none' }, at(c, 0.9))
}
