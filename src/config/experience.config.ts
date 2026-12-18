export type Tone = 'ink' | 'ivory'
export interface SceneConfig { id: string; chapter: string; vh: number; hidePrev: number; tones: [number, Tone][] }
export const FILM_SECONDS = 120
export const FPS = 24
export const scenes: SceneConfig[] = [
  { id: 'letter', chapter: 'INTRODUCTION', vh: 180, hidePrev: 0, tones: [[0, 'ink']] },
  { id: 'model', chapter: 'CULTURE AT ITS CORE', vh: 160, hidePrev: 0, tones: [[0, 'ink'], [0.62, 'ivory']] },
  { id: 'split', chapter: 'BRAND IDENTITY', vh: 160, hidePrev: 0, tones: [[0, 'ivory']] },
  { id: 'wordmark', chapter: 'WORDMARK', vh: 100, hidePrev: 0, tones: [[0, 'ivory'], [0.4, 'ink']] },
  { id: 'colour', chapter: 'COLOUR SYSTEM', vh: 130, hidePrev: 0.1, tones: [[0, 'ivory']] },
  { id: 'specimen', chapter: 'TYPOGRAPHY', vh: 160, hidePrev: 0.12, tones: [[0, 'ivory']] },
  { id: 'hierarchy', chapter: 'TYPE HIERARCHY', vh: 120, hidePrev: 0.12, tones: [[0, 'ink']] },
  { id: 'pattern', chapter: 'KINETIC PATTERN', vh: 220, hidePrev: 0, tones: [[0, 'ink'], [0.55, 'ivory']] },
  { id: 'editorial', chapter: 'THE IDEA / THE IMPACT', vh: 240, hidePrev: 0, tones: [[0, 'ivory']] },
  { id: 'mosaic', chapter: 'THE WORK', vh: 280, hidePrev: 0, tones: [[0, 'ivory']] },
  { id: 'world', chapter: 'IN THE WORLD', vh: 240, hidePrev: 0.12, tones: [[0, 'ivory']] },
  { id: 'outro', chapter: 'MAKE IT MATTER', vh: 120, hidePrev: 0.1, tones: [[0, 'ink'], [0.45, 'ivory']] },
]
