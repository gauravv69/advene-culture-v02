import { services } from '../../data/services'
import { projects } from '../../data/projects'
import { brand } from '../../config/brand.config'
export function ReducedView() {
  return (
    <main className="reduced" style={{ background: 'var(--oxblood)', minHeight: '100svh' }}>
      <section><h1 className="serif" style={{ fontSize: 'clamp(56px,16vw,260px)', color: 'var(--red)' }}>ADVENE CULTURE</h1><p className="mono">Independent creative agency — creativity with culture at its core.</p></section>
      <section id="services"><h2 className="serif" style={{ fontSize: 48 }}>Services</h2>{services.map((s) => (<article key={s.name} style={{ margin: '20px 0' }}><h3 className="serif" style={{ fontSize: 28 }}>{s.name}</h3><p style={{ maxWidth: '60ch' }}>{s.text}</p></article>))}</section>
      <section id="work"><h2 className="serif" style={{ fontSize: 48 }}>Work</h2><ul>{projects.map((p) => (<li key={p.title}>{p.category}: {p.title}</li>))}</ul></section>
      <section id="contact"><h2 className="serif" style={{ fontSize: 48 }}>Start a project</h2><p><a href={brand.contact.whatsapp}>WhatsApp +91 99232 00206</a></p><p><a href={brand.contact.instagram}>Instagram @adveneculture</a></p></section>
    </main>
  )
}
