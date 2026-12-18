// Central asset manifest. Replace the SVG stand-ins with real photography (see docs/ASSET_GUIDE.md).
const p = (n: number) => `/images/portfolio/tile-${String(n).padStart(2, '0')}.svg`
export const assets = {
  model: '/images/models/model-cutout.svg',
  editorial: [1, 2, 3, 4, 5].map((n) => ({ src: `/images/editorial/editorial-${n}.svg`, alt: `Illustrative editorial placeholder ${n}` })),
  tiles: Array.from({ length: 24 }, (_, i) => p(i + 1)),
}
