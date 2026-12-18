import { useEffect, useRef } from 'react'
import { services } from '../../data/services'
import { projects } from '../../data/projects'
import { brand } from '../../config/brand.config'
import { scenes } from '../../config/experience.config'
export function Panel({ onClose, go }: { onClose: () => void; go: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.focus(); const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Index: chapters, services, work and contact" className="panel-dialog">
      <button onClick={onClose} className="mono" style={{ position: 'fixed', top: 16, right: 16, color: 'var(--red)' }}>Close</button>
      <div style={{ display: 'grid', gap: 48, gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', maxWidth: 1200 }}>
        <nav aria-label="Chapters"><h2 className="mono" style={{ marginBottom: 12 }}>Chapters</h2>
          <ol style={{ listStyle: 'none', padding: 0 }}>{scenes.map((s, i) => (<li key={s.id}><button className="serif" style={{ fontSize: 28, lineHeight: 1.3, background: 'none', border: 0, color: 'inherit', cursor: 'pointer' }} onClick={() => { go(i); onClose() }}>{String(i + 1).padStart(2, '0')} {s.chapter}</button></li>))}</ol></nav>
        <section aria-labelledby="sv"><h2 id="sv" className="mono" style={{ marginBottom: 12 }}>Services</h2>
          {services.map((s) => (<div key={s.name} style={{ marginBottom: 18 }}><h3 className="serif" style={{ fontSize: 26 }}>{s.name}</h3><p style={{ maxWidth: '44ch', opacity: 0.8 }}>{s.text}</p></div>))}</section>
        <section aria-labelledby="wk"><h2 id="wk" className="mono" style={{ marginBottom: 12 }}>Work</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>{projects.map((p) => (<li key={p.title} style={{ marginBottom: 10 }}><span className="mono" style={{ opacity: 0.6 }}>{p.category}</span><br />{p.title}</li>))}</ul>
          <h2 className="mono" style={{ margin: '28px 0 12px' }}>Contact</h2>
          <p><a href={brand.contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp +91 99232 00206</a></p>
          <p><a href={brand.contact.instagram} target="_blank" rel="noreferrer">Instagram @adveneculture</a></p></section>
      </div>
    </div>
  )
}
