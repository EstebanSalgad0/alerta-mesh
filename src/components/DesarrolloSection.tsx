import { Map, Laptop, FlaskConical, CircleCheck } from 'lucide-react'
import { PhotoSlot } from './PhotoSlot'
import { D } from './shared'

// ─── Desarrollo / TRL ─────────────────────────────────────────────────────────
export function DesarrolloSection() {
  const phases = [
    { trl: 'TRL 2→3', phase: 'Fase 1', title: 'Diagnóstico y Mapeo', desc: 'Diagnóstico aplicado y mapeo participativo territorial con la comunidad de Villa Alegre.', color: '#1565C0', icon: Map },
    { trl: 'TRL 3→4', phase: 'Fase 2', title: 'Diseño y Programación', desc: 'Diseño de arquitectura de sistemas y desarrollo de la aplicación móvil.', color: '#2E7D32', icon: Laptop },
    { trl: 'TRL 4', phase: 'Fase 3', title: 'Prueba Experimental', desc: 'Simulacro sociotécnico en terreno con bomberos y vecinos.', color: '#C62828', icon: FlaskConical },
    { trl: 'TRL 4+', phase: 'Fase 4', title: 'Validación Final', desc: 'Validación de usabilidad y entrega formal del sistema a la comunidad.', color: '#6A1B9A', icon: CircleCheck },
  ]
  return (
    <section id="desarrollo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <span className="text-[#C62828] text-xs font-bold tracking-widest uppercase">Desarrollo y Validación</span>
          <h2 style={D.fontDisplay} className="text-[#212121] font-bold text-4xl lg:text-5xl mt-2 leading-tight">Avances: de la idea al territorio</h2>
          <p className="text-[#616161] mt-4 text-base leading-relaxed">Avance documentado mediante niveles de preparación tecnológica (TRL), desde la validación conceptual hasta la implementación territorial.</p>
        </div>
        <figure className="relative overflow-hidden rounded-3xl border-2 border-[#C62828] mb-12 bg-[#212121]">
          <PhotoSlot name="workshop" className="w-full aspect-[16/8] sm:aspect-[16/7] object-cover object-center" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 pt-16 bg-gradient-to-t from-[#212121] via-[#212121]/70 to-transparent">
            <span className="text-[#EF5350] text-xs font-bold uppercase tracking-widest">Co-diseño en terreno</span>
            <figcaption className="text-white text-sm sm:text-base font-medium mt-2 max-w-2xl">
              Taller participativo con voluntarios del Cuerpo de Bomberos de Villa Alegre y actores de la comunidad.
            </figcaption>
          </div>
        </figure>
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-[#E0E0E0]" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((p, i) => (
              <div key={i} className="relative">
                <div className="flex lg:flex-col items-start lg:items-center gap-4 p-6 rounded-2xl bg-[#F5F5F5] hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 relative z-10" style={{ background: `${p.color}18`, border: `2.5px solid ${p.color}`, color: p.color }}><p.icon aria-hidden className="size-5" /></div>
                  <div className="lg:text-center">
                    <span className="text-xs font-bold tracking-wider uppercase" style={{ color: p.color }}>{p.trl} · {p.phase}</span>
                    <h3 style={D.fontDisplay} className="font-bold text-[#212121] text-base mt-1 mb-2">{p.title}</h3>
                    <p className="text-[#616161] text-xs leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[#C62828] text-xs font-bold tracking-widest uppercase">Proyección</span>
            <h3 style={D.fontDisplay} className="text-[#212121] font-bold text-3xl mt-2 mb-4 leading-tight">Más allá de Villa Alegre</h3>
            <p className="text-[#616161] text-base leading-relaxed mb-6">Una vez validado, el protocolo y la arquitectura off-grid pueden adaptarse a otras comunidades rurales vulnerables de la Región del Maule y del país.</p>
            <div className="flex flex-wrap gap-3">
              {['Replicable', 'Open Source', 'Sin dependencias externas'].map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#E3F2FD] text-[#1565C0]">{tag}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '15km', label: 'Alcance estimado por nodo', color: '#C62828' },
              { value: '4+', label: 'Repetidores solares planificados', color: '#2E7D32' },
              { value: '0', label: 'Dependencia de internet', color: '#1565C0' },
              { value: '24/7', label: 'Operación continua off-grid', color: '#6A1B9A' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-5 text-center" style={{ background: `${s.color}10`, border: `1.5px solid ${s.color}22` }}>
                <div style={{ ...D.fontDisplay, color: s.color }} className="text-4xl font-extrabold mb-1">{s.value}</div>
                <p className="text-[#616161] text-xs leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
