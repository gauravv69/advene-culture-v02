import { gsap } from 'gsap'
type Timeline = ReturnType<typeof gsap.timeline>
type Selector = ReturnType<typeof gsap.utils.selector>
export interface SceneCtx { tl: Timeline; root: HTMLElement; at: number; dur: number; mobile: boolean; q: Selector }
export type SceneBuilder = (c: SceneCtx) => void
