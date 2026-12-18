import { useRef, useState } from 'react'
import { useGSAP, gsap, ScrollTrigger } from '../../lib/gsap'
import { createExperience, type Experience } from '../../lib/experienceController'
import { CinematicOverlay, type OverlayRefs } from './CinematicOverlay'
import { Panel } from './Panel'
import { LetterScene } from '../../scenes/LetterScene'
import { ModelScene } from '../../scenes/ModelScene'
import { SplitPanelScene } from '../../scenes/SplitPanelScene'
import { WordmarkScene } from '../../scenes/WordmarkScene'
import { ColorScene } from '../../scenes/ColorScene'
import { TypographyScene } from '../../scenes/TypographyScene'
import { TypeHierarchyScene } from '../../scenes/TypeHierarchyScene'
import { PatternScene } from '../../scenes/PatternScene'
import { EditorialScene } from '../../scenes/EditorialScene'
import { MosaicScene } from '../../scenes/MosaicScene'
import { ApplicationsScene } from '../../scenes/ApplicationsScene'
import { OutroScene } from '../../scenes/OutroScene'

export default function ExperienceStage() {
  const stage = useRef<HTMLDivElement>(null)
  const ov = useRef<OverlayRefs>({ overlay: null, no: null, name: null, tc: null })
  const exp = useRef<Experience | null>(null)
  const [open, setOpen] = useState(false)
  const cols = window.matchMedia('(max-width:768px)').matches ? 7 : 11

  useGSAP(() => {
    let cancelled = false, mm: gsap.MatchMedia | undefined
    const o = ov.current
    document.fonts.ready.then(() => {
      if (cancelled || !stage.current || !o.overlay || !o.no || !o.name || !o.tc) return
      mm = gsap.matchMedia()
      mm.add({ mobile: '(max-width: 768px)', desktop: '(min-width: 769px)' }, (ctx) => {
        const mobile = !!ctx.conditions?.mobile
        exp.current = createExperience({ stage: stage.current!, overlay: o.overlay!, chapterNo: o.no!, chapterName: o.name!, timecode: o.tc! }, mobile)
        return () => exp.current?.kill()
      })
      ScrollTrigger.refresh()
    })
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => { cancelled = true; window.removeEventListener('load', onLoad); mm?.revert() }
  }, { scope: stage })

  const go = (i: number) => { const y = exp.current?.starts()[i]; if (y !== undefined) window.scrollTo({ top: y + 2 }) }
  return (
    <>
      <a className="skip" href="#enquiry" onClick={(e) => { e.preventDefault(); go(11) }}>Skip to project enquiry</a>
      <main>
        <div ref={stage} className="stage">
          <LetterScene /><ModelScene /><SplitPanelScene /><WordmarkScene /><ColorScene /><TypographyScene />
          <TypeHierarchyScene /><PatternScene /><EditorialScene /><MosaicScene cols={cols} /><ApplicationsScene /><OutroScene />
          <CinematicOverlay ref={ov as React.Ref<OverlayRefs>} />
          <nav className="ui mono" aria-label="Experience">
            <button onClick={() => setOpen(true)} style={{ color: 'var(--ink, #080808)' }}>Index</button>
            <button onClick={() => go(11)} style={{ color: 'var(--ink, #080808)' }}>Skip film</button>
          </nav>
        </div>
      </main>
      {open && <Panel onClose={() => setOpen(false)} go={go} />}
    </>
  )
}
