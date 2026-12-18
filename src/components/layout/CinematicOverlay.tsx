import { forwardRef } from 'react'
export interface OverlayRefs { overlay: HTMLDivElement | null; no: HTMLSpanElement | null; name: HTMLSpanElement | null; tc: HTMLSpanElement | null }
export const CinematicOverlay = forwardRef<OverlayRefs>(function CinematicOverlay(_, ref) {
  const set = (k: keyof OverlayRefs) => (el: HTMLElement | null) => { const r = (ref as React.MutableRefObject<OverlayRefs>); if (r && 'current' in r) { r.current = r.current ?? { overlay: null, no: null, name: null, tc: null }; (r.current as unknown as Record<string, HTMLElement | null>)[k] = el } }
  return (
    <div ref={set('overlay')} className="overlay mono" aria-hidden="true">
      <div className="tl">ADVENE CULTURE{'\n'}BRAND FILM — 2026</div>
      <div className="tr"><span ref={set('no')}>CHAPTER 01</span>{'\n'}<span ref={set('name')}>INTRODUCTION</span></div>
      <div className="bl">INDEPENDENT CREATIVE AGENCY</div>
      <div className="br" ref={undefined}><span ref={set('tc')}>00:00:00:00</span></div>
    </div>
  )
})
