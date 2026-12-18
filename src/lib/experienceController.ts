import { gsap, ScrollTrigger } from './gsap'
import { scenes, FILM_SECONDS, FPS, type Tone } from '../config/experience.config'
import { builders } from '../scenes'
import { pad } from './timelineUtils'

export interface Experience { starts: () => number[]; kill: () => void }
interface Els { stage: HTMLElement; overlay: HTMLElement; chapterNo: HTMLElement; chapterName: HTMLElement; timecode: HTMLElement }

/** Builds one master timeline (1 unit = 1vh of scroll), pins the stage and scrubs it. */
export function createExperience(els: Els, mobile: boolean): Experience {
  const roots = Array.from(els.stage.querySelectorAll<HTMLElement>('[data-scene]'))
  const total = scenes.reduce((a, s) => a + s.vh, 0)
  const tl = gsap.timeline({ defaults: { ease: 'none' } })
  const offsets: number[] = []
  let t = 0
  scenes.forEach((s, i) => {
    offsets.push(t)
    const root = roots[i]
    if (i > 0) {
      tl.set(root, { autoAlpha: 1 }, t)
      tl.set(roots[i - 1], { autoAlpha: 0 }, t + s.hidePrev * s.vh + 0.001)
    }
    builders[i]({ tl, root, at: t, dur: s.vh, mobile, q: gsap.utils.selector(root) })
    t += s.vh
  })
  tl.set({}, {}, total) // pad timeline to exact length

  let lastIdx = -1, lastTone: Tone | '' = ''
  const st = ScrollTrigger.create({
    trigger: els.stage, pin: true, start: 'top top', end: () => `+=${(window.innerHeight * total) / 100}`,
    scrub: 0.8, animation: tl, invalidateOnRefresh: true, anticipatePin: 1,
    onUpdate: (self) => {
      const p = self.progress, time = p * total
      let idx = offsets.findIndex((o, i) => time >= o && time < o + scenes[i].vh); if (idx < 0) idx = scenes.length - 1
      const frames = Math.floor(p * FILM_SECONDS * FPS)
      const f = frames % FPS, s = Math.floor(frames / FPS)
      els.timecode.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
      if (idx !== lastIdx) { lastIdx = idx; els.chapterNo.textContent = `CHAPTER ${pad(idx + 1)}`; els.chapterName.textContent = scenes[idx].chapter }
      const local = (time - offsets[idx]) / scenes[idx].vh
      const tone = [...scenes[idx].tones].reverse().find(([from]) => local >= from)?.[1] ?? 'ink'
      if (tone !== lastTone) { lastTone = tone; gsap.to(els.overlay, { '--ink': tone === 'ink' ? '#080808' : '#F4F1EB', duration: 0.25, overwrite: true }) }
    },
  })
  const starts = () => offsets.map((o) => st.start + (o / total) * (st.end - st.start))
  return { starts, kill: () => { st.kill(); tl.kill() } }
}
