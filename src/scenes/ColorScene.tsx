import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
const bands = [['Deep Oxblood', '#280505', '40, 5, 5', '#F4F1EB'], ['Vivid Red', '#FF3038', '255, 48, 56', '#080808'], ['Near Black', '#080808', '8, 8, 8', '#F4F1EB'], ['Warm Ivory', '#F4F1EB', '244, 241, 235', '#080808']]
export const ColorScene = () => (
  <div className="scene" data-scene style={{ display: 'flex', flexDirection: 'column', background: '#280505' }}>
    {bands.map(([n, hex, rgb, fg]) => (
      <div key={n} data-band style={{ flex: '1 1 0', background: hex, color: fg, position: 'relative', overflow: 'hidden', minHeight: 0 }}>
        <p className="mono abs" style={{ left: 'var(--edge)', top: 'calc(var(--edge)*2.4)' }}>{n}<br />{hex}<br />RGB {rgb}</p>
      </div>
    ))}
  </div>
)
export const buildColour: SceneBuilder = (c) => {
  const { tl, q } = c
  const B = q('[data-band]') as HTMLElement[]
  gsap.set(B, { flexGrow: 0.0001 }); gsap.set(B[0], { flexGrow: 1 })
  B.slice(1).forEach((b, i) => tl.to(b, { flexGrow: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.1 + i * 0.2)))
  tl.to(B[0], { flexGrow: 0.0001, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.75))
  tl.to([B[2], B[3]], { flexGrow: 0.0001, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.75))
  tl.to(B[1], { flexGrow: 1, duration: 0.2 * c.dur, ease: 'none' }, at(c, 0.75))
}
