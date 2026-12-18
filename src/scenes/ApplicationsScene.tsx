import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
import { assets } from '../data/assets'
const F = (bg: string, fg: string): React.CSSProperties => ({ position: 'absolute', inset: 0, background: bg, color: fg, overflow: 'hidden' })
const tag = (t: string) => <p className="mono abs" style={{ left: 'var(--edge)', bottom: 'calc(var(--edge)*3.2)' }}>{t}<br />Illustrative mockup</p>
export const ApplicationsScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--oxblood)' }}>
    <div data-f style={F('#280505', '#F4F1EB')}>
      <div className="abs" style={{ left: '8%', right: '8%', top: '16%', height: '48%', background: '#080808', border: '10px solid #F4F1EB' }}><p className="serif wm abs" style={{ inset: 0, display: 'grid', placeItems: 'center', color: '#FF3038', textAlign: 'center' }}>ADVENE CULTURE</p></div>
      <div className="abs" style={{ left: '48%', width: 14, top: '64%', bottom: 0, background: '#F4F1EB' }} />{tag('Billboard — PR & Digital Strategy')}
    </div>
    <div data-f style={F('#080808', '#F4F1EB')}>
      <div className="abs" style={{ left: '50%', top: '50%', width: 'min(60vw,46svh)', aspectRatio: '3/4', background: '#FF3038', transform: 'translate(-50%,-52%) perspective(900px) rotateY(-14deg)', padding: 24 }}>
        <p className="serif" style={{ color: '#080808', fontSize: 'clamp(36px,6vw,100px)' }}>MAKE IT MATTER.</p></div>{tag('Street poster — Creative Content Production')}
    </div>
    <div data-f style={F('#280505', '#F4F1EB')}>
      <div className="abs" style={{ left: '50%', top: '46%', width: 'min(84vw,150svh)', aspectRatio: '16/10', background: '#080808', border: '12px solid #F4F1EB', transform: 'translate(-50%,-50%)' }}>
        <div className="mono" style={{ padding: 16, display: 'flex', justifyContent: 'space-between' }}><span>Advene Culture</span><span>Work Services Contact</span></div>
        <div className="serif" aria-hidden="true" style={{ position: 'absolute', right: '8%', bottom: '-10%', fontSize: 'min(40vw,60svh)', color: '#FF3038' }}>A</div></div>{tag('Desktop — Website Development')}
    </div>
    <div data-f style={F('#080808', '#080808')}>
      <div className="abs" style={{ left: '50%', top: '50%', width: 'min(90vw,160svh)', aspectRatio: '2/1.2', display: 'grid', gridTemplateColumns: '1fr 1fr', transform: 'translate(-50%,-52%)', background: '#F4F1EB' }}>
        <div style={{ padding: 24 }}><p className="serif" style={{ fontSize: 'clamp(28px,5vw,80px)' }}>Creativity with culture at its core.</p></div>
        <img src={assets.tiles[4]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
      <p className="mono abs" style={{ left: 'var(--edge)', bottom: 'calc(var(--edge)*3.2)', color: '#F4F1EB' }}>Printed collateral — Creative Content Production<br />Illustrative mockup</p>
    </div>
    <div data-f style={F('#280505', '#F4F1EB')}>
      <div className="abs" style={{ left: '50%', top: '50%', width: 'min(80vw,130svh)', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, transform: 'translate(-50%,-52%) perspective(1000px) rotateX(18deg) rotateZ(-6deg)' }}>
        {[8, 3, 11, 15, 20, 1, 6, 13, 18].map((n) => (<img key={n} src={assets.tiles[n]} alt="" loading="lazy" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} />))}</div>{tag('Social grid — Social Media Management')}
    </div>
  </div>
)
export const buildWorld: SceneBuilder = (c) => {
  const { tl, q } = c
  const f = q('[data-f]')
  const dirs = ['inset(0 0 0 100%)', 'inset(100% 0 0 0)', 'inset(0 100% 0 0)', 'inset(0 0 100% 0)']
  gsap.set(f, { visibility: 'visible' }); gsap.set(f.slice(1), { clipPath: (i: number) => dirs[i % 4] })
  tl.fromTo(f[0], { clipPath: 'inset(40% 40% 40% 40%)', scale: 0.9 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.15 * c.dur, ease: 'none' }, at(c, 0))
  f.slice(1).forEach((el, i) => {
    const s = 0.2 + i * 0.2
    tl.to(el, { clipPath: 'inset(0 0 0 0)', duration: 0.1 * c.dur, ease: 'none' }, at(c, s))
    tl.fromTo(el, { scale: 1.1 }, { scale: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, s))
  })
  tl.fromTo(f[0], { scale: 1 }, { scale: 1.08, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.15))
}
