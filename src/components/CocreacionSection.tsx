import { Siren, Houses, Handshake, Cpu } from 'lucide-react'
import { useState } from 'react'
import { PhotoSlot } from './PhotoSlot'
import { D, MeshIcon } from './shared'

// ─── Co-creación ──────────────────────────────────────────────────────────────
export function CocreacionSection() {
  const [tab, setTab] = useState<'actores' | 'equipo'>('actores')
  return (
    <section id="cocreacion" className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 items-center mb-12">
          <div>
            <span className="text-[#C62828] text-xs font-bold tracking-widest uppercase">Equipo e instituciones</span>
            <h2 style={D.fontDisplay} className="text-[#212121] font-bold text-4xl lg:text-5xl mt-2 leading-tight">Un ecosistema sociotécnico construido desde el territorio</h2>
            <p className="text-[#616161] mt-4 text-base max-w-xl leading-relaxed">
              Estudiantes de Trabajo Social e Ingeniería, el Cuerpo de Bomberos de Villa Alegre y la comunidad local convierten necesidades reales en decisiones técnicas. La tecnología no se impone: se prueba, conversa y co-diseña.
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Universidad Autónoma de Chile", "Bomberos de Villa Alegre", "Comunidad local"].map(institution => (
                <span key={institution} className="rounded-full bg-white border border-[#1565C0]/20 px-4 py-2 text-xs font-semibold text-[#1565C0]">
                  {institution}
                </span>
              ))}
            </div>
          </div>
          <figure className="overflow-hidden rounded-3xl border-2 border-[#1565C0] bg-white shadow-lg">
            <PhotoSlot name="team" className="w-full aspect-[4/3] object-cover object-center" />
            <figcaption className="px-5 py-4 text-xs text-[#616161] leading-relaxed">
              Trabajo interdisciplinario y pruebas de la red con actores vinculados al territorio.
            </figcaption>
          </figure>
        </div>
        <div className="flex gap-2 mb-10">
          {[{ key: 'actores', label: 'Actores Territoriales' }, { key: 'equipo', label: 'Equipo Interdisciplinario' }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key as 'actores' | 'equipo')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${tab === t.key ? 'bg-[#C62828] text-white' : 'bg-white text-[#616161] hover:bg-[#E3F2FD]'}`}
              style={D.fontDisplay}>{t.label}</button>
          ))}
        </div>
        {tab === 'actores' && (
          <div className="grid md:grid-cols-2 gap-6 animate-fadeInUp">
            <div className="bg-white rounded-3xl p-8 border-l-4 border-[#C62828]">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-[#C62828]"><Siren aria-hidden className="size-6" /></div>
                <div>
                  <h3 style={D.fontDisplay} className="font-bold text-[#212121] text-lg leading-tight">Cuerpo de Bomberos</h3>
                  <p className="text-[#C62828] text-sm font-medium">Villa Alegre · Tercera Cía. Putagán</p>
                </div>
              </div>
              <div className="space-y-3">
                <div><span className="text-xs font-bold text-[#616161] tracking-wider uppercase">Su rol</span>
                  <p className="text-[#212121] text-sm mt-1 leading-relaxed">Primera línea de respuesta y validadores tácticos del sistema.</p></div>
                <div><span className="text-xs font-bold text-[#616161] tracking-wider uppercase">Su aporte</span>
                  <p className="text-[#212121] text-sm mt-1 leading-relaxed">Co-diseñan el <strong>Manual Operativo</strong>, integrando protocolos reales y flujos de despacho para reducir la sobrecarga bajo presión.</p></div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border-l-4 border-[#1565C0]">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1565C0]"><Houses aria-hidden className="size-6" /></div>
                <div>
                  <h3 style={D.fontDisplay} className="font-bold text-[#212121] text-lg leading-tight">Comunidad Local</h3>
                  <p className="text-[#1565C0] text-sm font-medium">Vecinos y Dirigentes Rurales</p>
                </div>
              </div>
              <div className="space-y-3">
                <div><span className="text-xs font-bold text-[#616161] tracking-wider uppercase">Su rol</span>
                  <p className="text-[#212121] text-sm mt-1 leading-relaxed">Usuarios finales y monitores de riesgo en sectores rurales vulnerables.</p></div>
                <div><span className="text-xs font-bold text-[#616161] tracking-wider uppercase">Su aporte</span>
                  <p className="text-[#212121] text-sm mt-1 leading-relaxed">Participan en el <strong>mapeo territorial participativo</strong> y validan la usabilidad sin barreras técnicas.</p></div>
              </div>
            </div>
          </div>
        )}
        {tab === 'equipo' && (
          <div className="animate-fadeInUp grid md:grid-cols-3 gap-0">
            <div className="bg-[#E3F2FD] rounded-3xl md:rounded-r-none p-8">
              <div className="w-10 h-10 bg-[#1565C0] rounded-xl flex items-center justify-center text-white text-lg mb-4"><Handshake aria-hidden className="size-5" /></div>
              <h3 style={D.fontDisplay} className="font-bold text-[#1565C0] text-xl mb-4">Trabajo Social</h3>
              <ul className="space-y-2">{['Lidera la Investigación-Acción Participativa (IAP)', 'Traduce necesidades en requerimientos funcionales', 'Asegura acceso a usuarios no expertos'].map((t, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#212121]"><span className="text-[#1565C0] shrink-0 mt-0.5">→</span>{t}</li>
              ))}</ul>
            </div>
            <div className="bg-[#C62828] md:rounded-none p-8 flex flex-col items-center justify-center text-center">
              <MeshIcon size={36} />
              <p style={D.fontDisplay} className="text-white font-bold text-sm mt-3 leading-snug">Intersección<br />Sociotécnica</p>
              <p className="text-white/70 text-xs mt-2">Tecnología diseñada desde y para la comunidad</p>
            </div>
            <div className="bg-[#F5F5F5] rounded-3xl md:rounded-l-none p-8">
              <div className="w-10 h-10 bg-[#212121] rounded-xl flex items-center justify-center text-white text-lg mb-4"><Cpu aria-hidden className="size-5" /></div>
              <h3 style={D.fontDisplay} className="font-bold text-[#212121] text-xl mb-4">Ing. Informática</h3>
              <ul className="space-y-2">{['Diseña arquitectura de sistemas distribuidos off-grid', 'Configura microcontroladores y protocolo MeshCore', 'Desarrolla la app móvil desde el manual co-creado'].map((t, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#212121]"><span className="text-[#C62828] shrink-0 mt-0.5">→</span>{t}</li>
              ))}</ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
