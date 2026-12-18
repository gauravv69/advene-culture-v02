import type { SceneBuilder } from '../types'
import { at, gsap } from '../lib/timelineUtils'
const rows: [string, string, string][] = [
  ['DISPLAY TITLE', 'min(13vh,9vw)', 'Hedvig Letters Serif / 144 / 400 / 0.9'],
  ['H1 Headline', 'min(9vh,6vw)', 'Hedvig Letters Serif / 96 / 400 / 1.0'],
  ['H2 Headline', 'min(6.5vh,4.2vw)', 'Hedvig Letters Serif / 64 / 400 / 1.05'],
  ['H3 Headline', 'min(4.5vh,3vw)', 'Hedvig Letters Serif / 40 / 400 / 1.1'],
  ['H4 Headline', 'min(3.4vh,2.2vw)', 'Hedvig Letters Serif / 28 / 400 / 1.2'],
  ['Paragraph text', '17px', 'Inter / 17 / 400 / 1.6'],
  ['Caption text', '12px', 'IBM Plex Mono / 12 / 400 / 1.5'],
]
export const TypeHierarchyScene = () => (
  <div className="scene" data-scene style={{ background: 'var(--ivory)', color: 'var(--black)', display: 'flex', flexDirection: 'column', padding: 'calc(var(--edge)*2.4) var(--edge)' }}>
    {rows.map(([t, size, meta], i) => (
      <div key={t} data-row style={{ flex: i < 2 ? '2 1 0' : '1 1 0', borderTop: '1px solid #08080866', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, minHeight: 0, overflow: 'hidden' }}>
        <span className={i < 5 ? 'serif' : ''} style={{ fontSize: size, lineHeight: 1.05, fontFamily: i === 5 ? 'var(--sans)' : i === 6 ? 'var(--mono)' : undefined, whiteSpace: 'nowrap' }}>{t}</span>
        <span className="mono" style={{ opacity: 0.7, textAlign: 'right' }}>{meta}</span>
      </div>
    ))}
    <div data-wipe className="abs" style={{ inset: 0, background: 'var(--red)', clipPath: 'inset(0 0 0 100%)' }} />
  </div>
)
export const buildHierarchy: SceneBuilder = (c) => {
  const { tl, q } = c
  const R = q('[data-row]')
  gsap.set(R, { clipPath: 'inset(0 0 100% 0)', yPercent: 40 })
  tl.to(R, { clipPath: 'inset(0 0 0% 0)', yPercent: 0, stagger: 0.09 * c.dur, duration: 0.16 * c.dur, ease: 'none' }, at(c, 0.05))
  tl.to(q('[data-wipe]'), { clipPath: 'inset(0 0 0 0%)', duration: 0.12 * c.dur, ease: 'none' }, at(c, 0.88))
}
