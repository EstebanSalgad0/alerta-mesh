import { DEMO_SIMULADOR_URL } from '../config'
import { ExternalLink } from './ExternalLink'
import { PhotoSlot } from './PhotoSlot'
import { D } from './shared'

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-[#212121]">
      <PhotoSlot name="territory" loading="eager" className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2342]/95 via-[#1565C0]/78 to-[#0A2342]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#212121]/80 via-transparent to-[#0A2342]/25" />
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-32">
        <div className="animate-fadeInUp max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 border border-[#C62828]/40 text-[#EF5350]" style={{ background: 'rgba(198,40,40,0.12)' }}>
            <span className="w-2 h-2 rounded-full bg-[#EF5350] inline-block" style={{ animation: 'blink 1.5s ease-in-out infinite' }} />
            Villa Alegre · Región del Maule · Chile
          </div>
          <h1 style={D.fontDisplay} className="text-white font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-none tracking-tight mb-6 drop-shadow-lg">
            Alerta-<span className="text-[#EF5350]">Mesh</span>
          </h1>
          <p style={D.fontDisplay} className="text-white text-xl sm:text-2xl lg:text-3xl font-semibold mb-5 leading-tight max-w-2xl drop-shadow-md">
            Comunicación que no se cae: una red comunitaria que funciona sin luz ni internet
          </p>
          <p className="text-white/80 text-base mb-8 max-w-xl leading-relaxed">
            Tecnología off-grid desarrollada con Bomberos y comunidades rurales para sostener alertas y coordinación durante una emergencia.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            {['Sin internet', 'Sin red móvil', 'Comunicación descentralizada'].map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/10 text-white border border-white/20">{tag}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={DEMO_SIMULADOR_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-[#C62828] text-white font-semibold text-sm hover:bg-[#8E1A1A] transition-colors">Probar el simulador →</a>
            <a href="#app-movil" className="px-6 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors">Ver la app</a>
            <ExternalLink className="px-6 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs tracking-widest uppercase">Explorar</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
