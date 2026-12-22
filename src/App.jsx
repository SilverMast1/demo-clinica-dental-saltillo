import { useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, ShieldCheck, Calendar, MapPin, Clock, Phone, MessageCircle,
  ChevronLeft, ChevronRight, ChevronDown, Star, CheckCircle2, Smile
} from 'lucide-react'

const SERVICES = {
  Estética: [
    { name: 'Limpieza ultrasónica', desc: 'Profilaxis completa con pulido y revisión preventiva.', price: 'Desde $650 MXN' },
    { name: 'Blanqueamiento LED', desc: 'Resultados visibles desde la primera sesión sin sensibilidad.', price: 'Desde $2,400 MXN' },
    { name: 'Carillas de resina', desc: 'Diseño natural para mejorar forma, color y simetría.', price: 'Desde $1,800 MXN' },
  ],
  Ortodoncia: [
    { name: 'Brackets metálicos', desc: 'Tratamiento clásico con seguimiento mensual personalizado.', price: 'Desde $3,500 MXN inicial' },
    { name: 'Brackets estéticos', desc: 'Opción discreta de zafiro o porcelana de alta resistencia.', price: 'Desde $5,900 MXN inicial' },
    { name: 'Alineadores transparentes', desc: 'Corrección dental removible con planeación digital.', price: 'Cotización en consulta' },
  ],
  Implantes: [
    { name: 'Valoración con radiografía', desc: 'Diagnóstico claro con plan de tratamiento por etapas.', price: '$450 MXN' },
    { name: 'Corona de zirconia', desc: 'Estética natural y máxima durabilidad para molares y frente.', price: 'Desde $4,800 MXN' },
    { name: 'Implante dental', desc: 'Reemplazo fijo de titanio biocompatible con garantía.', price: 'Cotización en consulta' },
  ],
}

const TESTIMONIALS = [
  { name: 'Mariana G.', zone: 'Col. República, Saltillo', text: 'Me explicaron todo con calma y sin sorpresas en el precio. La atención por WhatsApp fue rapidísima.' },
  { name: 'Carlos R.', zone: 'Blvd. Venustiano Carranza', text: 'Excelente trato para mi blanqueamiento. Consultorio limpio, puntual y con equipo moderno.' },
  { name: 'Laura M.', zone: 'Residencial San Patricio', text: 'Llevo el control de ortodoncia de mis dos hijos aquí y siempre se han sentido muy cómodos.' },
]

const FAQS = [
  { q: '¿Cómo agendo mi primera cita?', a: 'Solo elige tu tratamiento y horario en el formulario de esta página y te confirmamos por WhatsApp en minutos.' },
  { q: '¿Aceptan pagos con tarjeta?', a: 'Sí, aceptamos efectivo, transferencia y tarjetas de débito o crédito en consultorio.' },
  { q: '¿Atienden urgencias dentales?', a: 'Sí, contamos con espacios prioritarios el mismo día para dolor agudo, fracturas o infecciones.' },
]

export default function App() {
  const [tab, setTab] = useState('Estética')
  const [tIdx, setTIdx] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState({ name: '', service: 'Limpieza ultrasónica', schedule: 'Mañana (9:00 – 13:00)' })

  const handleBook = (e) => {
    e.preventDefault()
    const msg = `Hola Sonrisa Norte, soy ${form.name || 'un paciente'}. Me gustaría agendar cita para *${form.service}* en el horario: ${form.schedule}.`
    window.open(`https://wa.me/528440000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="demo-banner">
        Sitio de demostración interactivo — Diseño web para clínicas dentales en Saltillo
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#inicio" className="brand">
            <span className="brand-icon"><Smile size={22} /></span>
            <span>Sonrisa Norte</span>
          </a>
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#agendar">Agendar cita</a>
            <a href="#resenas">Reseñas</a>
            <a href="#faq">Preguntas</a>
          </nav>
          <a href="#agendar" className="btn btn-primary">
            <Calendar size={17} /> Agendar
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="eyebrow"><Sparkles size={15} /> Clínica Dental en Saltillo, Coah.</span>
              <h1>Tu sonrisa en manos <span>especialistas</span> y sin estrés.</h1>
              <p>Odontología estética, ortodoncia y rehabilitación con precios claros, tecnología moderna y confirmación directa por WhatsApp.</p>
              <div className="hero-actions">
                <a href="#agendar" className="btn btn-primary"><MessageCircle size={18} /> Agendar por WhatsApp</a>
                <a href="#servicios" className="btn btn-outline">Ver tratamientos y precios</a>
              </div>
              <div className="stats">
                <div className="stat"><strong>15+ años</strong><span>De experiencia</span></div>
                <div className="stat"><strong>4.9 / 5</strong><span>Reseñas locales</span></div>
                <div className="stat"><strong>+3,200</strong><span>Pacientes atendidos</span></div>
              </div>
            </motion.div>

            <motion.aside
              className="hero-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <span className="hero-badge"><ShieldCheck size={15} /> Diagnóstico transparente</span>
              <h3>¿Primera vez con nosotros?</h3>
              <p style={{ color: '#d0eef5', fontSize: '0.95rem' }}>Te explicamos tu plan paso a paso antes de iniciar cualquier tratamiento.</p>
              <ul className="hero-card-list">
                <li><CheckCircle2 size={18} color="#5eead4" /> Revisión y presupuesto sin sorpresas</li>
                <li><CheckCircle2 size={18} color="#5eead4" /> Equipo esterilizado bajo norma</li>
                <li><CheckCircle2 size={18} color="#5eead4" /> Atención puntual en zona norte</li>
              </ul>
              <a href="#agendar" className="btn btn-primary" style={{ width: '100%' }}>Solicitar valoración</a>
            </motion.aside>
          </div>
        </section>

        <section id="servicios" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Tratamientos y precios base</h2>
              <p>Selecciona una especialidad para conocer nuestros servicios más solicitados en Saltillo.</p>
            </div>
            <div className="tabs" role="tablist" aria-label="Especialidades dentales">
              {Object.keys(SERVICES).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  className={`tab-btn ${tab === k ? 'active' : ''}`}
                  onClick={() => setTab(k)}
                >
                  {k}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                className="cards-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {SERVICES[tab].map((s) => (
                  <article key={s.name} className="card">
                    <h3>{s.name}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>{s.desc}</p>
                    <span className="price">{s.price}</span>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="agendar" className="section">
          <div className="container booking-grid">
            <form className="form-card" onSubmit={handleBook}>
              <h2 style={{ marginBottom: 8 }}>Agenda tu cita en segundos</h2>
              <p style={{ color: 'var(--muted)', marginBottom: 20 }}>Te enviamos confirmación inmediata por WhatsApp.</p>
              <div className="form-group">
                <label htmlFor="name">Tu nombre</label>
                <input id="name" type="text" placeholder="Ej. Ana López" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="service">Tratamiento de interés</label>
                <select id="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                  {Object.values(SERVICES).flat().map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="schedule">Horario preferido</label>
                <select id="schedule" value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })}>
                  <option>Mañana (9:00 – 13:00)</option>
                  <option>Tarde (15:00 – 19:00)</option>
                  <option>Sábado (9:00 – 14:00)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <MessageCircle size={18} /> Enviar solicitud por WhatsApp
              </button>
            </form>

            <div className="info-card">
              <h2 style={{ marginBottom: 8 }}>Ubicación y horarios</h2>
              <p style={{ color: 'var(--muted)' }}>Fácil acceso y estacionamiento en Saltillo.</p>
              <ul className="info-list">
                <li><MapPin size={20} color="var(--primary)" /><div><strong>Dirección</strong>Blvd. Venustiano Carranza, Col. República Norte, Saltillo, Coah.</div></li>
                <li><Clock size={20} color="var(--primary)" /><div><strong>Horario</strong>Lunes a Viernes: 9:00 – 19:00 h · Sábados: 9:00 – 14:00 h</div></li>
                <li><Phone size={20} color="var(--primary)" /><div><strong>Teléfono / WhatsApp</strong>+52 844 000 0000 (número de muestra)</div></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="resenas" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Lo que dicen nuestros pacientes</h2>
            </div>
            <div className="testimonial-box">
              <div className="stars" aria-label="5 de 5 estrellas">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={tIdx} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.25 }}>
                  <blockquote>“{TESTIMONIALS[tIdx].text}”</blockquote>
                  <strong>{TESTIMONIALS[tIdx].name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{TESTIMONIALS[tIdx].zone}</div>
                </motion.div>
              </AnimatePresence>
              <div className="carousel-controls">
                <button className="icon-btn" aria-label="Reseña anterior" onClick={() => setTIdx((tIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}><ChevronLeft size={18} /></button>
                <button className="icon-btn" aria-label="Siguiente reseña" onClick={() => setTIdx((tIdx + 1) % TESTIMONIALS.length)}><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container">
            <div className="section-head"><h2>Preguntas frecuentes</h2></div>
            <div className="faq-list">
              {FAQS.map((item, i) => (
                <div key={item.q} className="faq-item">
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span>{item.q}</span>
                    <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div className="faq-a" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p><strong>Sonrisa Norte</strong> · Saltillo, Coahuila · Sitio de demostración creado en React + Framer Motion</p>
        </div>
      </footer>

      <a className="wa-float" href="https://wa.me/528440000000" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <MessageCircle size={26} />
      </a>
    </MotionConfig>
  )
}
