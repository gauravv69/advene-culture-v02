import { assets } from '../../data/assets'
export const GRID = 11
export const CENTRE = Math.floor(GRID / 2)
/** Large grid, centre tile = last editorial frame. Tiles are revealed ring by ring by MosaicScene. */
export function PerspectiveMosaic({ cols }: { cols: number }) {
  const c = Math.floor(cols / 2)
  return (
    <div data-persp className="abs" style={{ inset: 0, perspective: 1400 }}>
      <div data-grid className="abs" style={{ left: '50%', top: '50%', display: 'grid', gridTemplateColumns: `repeat(${cols}, var(--fw))`, gridAutoRows: 'var(--fh)', gap: 'calc(var(--fw)*0.03)', transformStyle: 'preserve-3d' }}>
        {Array.from({ length: cols * cols }, (_, i) => {
          const x = (i % cols) - c, y = Math.floor(i / cols) - c
          const centre = x === 0 && y === 0
          return (
            <div key={i} data-tile data-x={x} data-y={y} style={{ overflow: 'hidden' }}>
              <img src={centre ? assets.editorial[4].src : assets.tiles[(i * 7) % assets.tiles.length]} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
