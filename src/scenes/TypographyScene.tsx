import type { SceneBuilder } from '../types'
import { at } from '../lib/timelineUtils'
import { SplitText } from '../lib/gsap'
const groups = [['Uppercase', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], ['Lowercase', 'abcdefghijklmnopqrstuvwxyz'], ['Numerals', '0123456789'], ['Symbols', '!@#$%&*()']]
export const TypographyScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--black)', color: 'var(--ivory)' }}>
    <div data-shift className="abs" style={{ inset: 0 }}>
      <div className="abs" style={{ left: 'var(--edge)', top: '14%' }}>
        {['Hedvig', 'Letters', 'Serif'].map((w) => (<div key={w} className="mask"><div data-name className="serif" style={{ fontSize: 'clamp(44px,9vw,170px)', lineHeight: 0.95 }}>{w}</div></div>))}
      </div>
      <div data-aa className="abs serif" aria-hidden="true" style={{ right: 0, top: '4%', fontSize: 'clamp(160px,34vw,620px)', color: 'var(--red)', clipPath: 'inset(100% 0 0 0)' }}>Aa</div>
      <div className="abs" style={{ left: 'var(--edge)', right: 'var(--edge)', bottom: 'calc(var(--edge)*2.6)', display: 'grid', gap: 10 }}>
        {groups.map(([l, s]) => (<div key={l}><span className="mono" style={{ opacity: 0.6 }}>{l}</span><div data-chars className="serif" style={{ fontSize: 'clamp(16px,2.6vw,44px)', lineHeight: 1.1, wordBreak: 'break-all' }}>{s}</div></div>))}
      </div>
    </div>
  </div>
)
export const buildSpecimen: SceneBuilder = (c) => {
  const { tl, q } = c
  tl.fromTo(q('[data-name]'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06 * c.dur, duration: 0.12 * c.dur, ease: 'none' }, at(c, 0.12))
  tl.to(q('[data-aa]'), { clipPath: 'inset(0% 0 0 0)', duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.25))
  q('[data-chars]').forEach((el, i) => {
    const s = SplitText.create(el as HTMLElement, { type: 'chars' })
    tl.fromTo(s.chars, { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, stagger: 0.12 * c.dur / s.chars.length * 3, duration: 0.05 * c.dur, ease: 'none' }, at(c, 0.4 + i * 0.1))
  })
  tl.to(q('[data-shift]'), { xPercent: -6, yPercent: -8, duration: 0.3 * c.dur, ease: 'none' }, at(c, 0.7))
}
