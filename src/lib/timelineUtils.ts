import { SceneCtx } from '../types'
import { gsap } from './gsap'
/** Hide `from` on the way in/out: clip-path reveal helper used by scenes. */
export const wipe = (c: SceneCtx, el: Element | string, from: string, pos: number, len: number) =>
  c.tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: len * c.dur, ease: 'none' }, c.at + pos * c.dur)
export const at = (c: SceneCtx, f: number) => c.at + f * c.dur
export const lin = { ease: 'none' } as const
export const pad = (n: number, l = 2) => String(n).padStart(l, '0')
export { gsap }
