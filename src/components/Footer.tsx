import { MapPin } from 'lucide-react'
import { ExternalLink } from './ExternalLink'
import { NAV_ITEMS } from '../data/navigation'
import { D, ProjectLogo } from './shared'

// ─── Footer ───────────────────────────────────────────────────────────────────
export function Footer() {
  const team = [
    { role: 'Dirección del proyecto', name: 'Marcos Cereceda Otárola' },
    { role: 'Gestión territorial', name: 'Manuel Castro Lucero' },
    { role: 'Co-creadora', name: 'Skarleth Muñoz Torres' },
    { role: 'Investigadora', name: 'Katalina Acuña Montecinos' },
    { role: 'Diseño de dashboard', name: 'Abril Cifuentes Pareja' },
    { role: 'Arquitectura de sistemas', name: 'Sebastián Freire Valenzuela' },
    { role: 'Implementación de IA', name: 'Felipe Arévalo Galaz' },
  ]
  return (
    <footer id="contacto" className="bg-[#212121] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="rounded-xl bg-white p-3">
                <ProjectLogo className="w-56 h-auto" />
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-md">
              Proyecto desarrollado en la <strong className="text-white">Universidad Autónoma de Chile, Sede Talca</strong>. En colaboración con el <strong className="text-white">Cuerpo de Bomberos de Villa Alegre</strong>.
            </p>
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-white/10 bg-white/5">
              <MapPin aria-hidden className="size-6 shrink-0 text-[#EF5350]" />
              <div>
                <p style={D.fontDisplay} className="text-white font-semibold text-sm">Contacto</p>
                <p className="text-white/50 text-xs">Universidad Autónoma de Chile · Sede Talca</p>
              </div>
            </div>
            <ExternalLink className="inline-block mt-4 px-6 py-3 rounded-full bg-[#C62828] text-white font-semibold text-sm hover:bg-[#8E1A1A] transition-colors" />
          </div>
          <div>
            <h3 style={D.fontDisplay} className="text-white font-bold text-lg mb-6">Equipo Interdisciplinario</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {team.map((m, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-1 h-1 rounded-full bg-[#C62828] mt-2 shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium">{m.name}</p>
                    <p className="text-white/40 text-xs">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">© {new Date().getFullYear()} Alerta-Mesh · Universidad Autónoma de Chile</p>
          <div className="flex gap-6">
            {NAV_ITEMS.filter(n => !n.external).slice(0, 5).map(n => (
              <a key={n.href} href={n.href} className="text-white/30 text-xs hover:text-white/70 transition-colors">{n.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
