import { PhotoSlot } from './PhotoSlot'
import { D } from './shared'

// ─── Solución e infraestructura ───────────────────────────────────────────────
export function InfraSection() {
  const components = [
    { number: "01", title: "Nodos Companion", desc: "Dispositivos portátiles para vecinos y Bomberos que envían mensajes y alertas por radio LoRa." },
    { number: "02", title: "Repetidores solares", desc: "Extienden la cobertura desde puntos estratégicos y operan sin depender de la red eléctrica." },
    { number: "03", title: "Room Server local", desc: "Almacena mensajes pendientes y los entrega cuando el dispositivo destinatario vuelve a conectarse." },
    { number: "04", title: "Aplicación móvil", desc: "Traduce la complejidad técnica en flujos claros de alerta, confirmación y coordinación territorial." },
  ]

  return (
    <section id="infraestructura" className="py-24 bg-[#212121]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-[#EF5350] text-xs font-bold tracking-widest uppercase">La solución</span>
          <h2 style={D.fontDisplay} className="text-white font-bold text-4xl lg:text-5xl mt-2 leading-tight max-w-4xl">
            Alerta-Mesh: una red que funciona cuando todo lo demás falla
          </h2>
          <p className="text-white/60 mt-4 text-base max-w-2xl leading-relaxed">
            Cuatro componentes trabajan como un solo sistema autónomo para sostener la comunicación crítica sin luz, internet ni cobertura móvil.
          </p>
        </div>

        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-8 items-stretch">
          <figure className="relative overflow-hidden rounded-3xl border-2 border-[#C62828] min-h-[420px] bg-[#0F172A]">
            <PhotoSlot name="hardware" className="absolute inset-0 w-full h-full object-cover object-center" />
            <div className="absolute inset-x-0 bottom-0 p-6 pt-20 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-transparent">
              <span className="text-[#EF5350] text-xs font-bold uppercase tracking-widest">Prototipo real</span>
              <figcaption className="text-white text-sm mt-2 leading-relaxed">
                Nodos LoRa ensamblados y probados por el equipo de Alerta-Mesh.
              </figcaption>
            </div>
          </figure>

          <div className="grid sm:grid-cols-2 gap-4">
            {components.map(component => (
              <article key={component.number} className="rounded-3xl border border-white/10 bg-white/5 p-6 hover:border-[#1565C0]/70 transition-colors">
                <span style={D.fontDisplay} className="text-[#EF5350] text-xs font-bold tracking-widest">{component.number}</span>
                <h3 style={D.fontDisplay} className="text-white font-bold text-xl mt-4 mb-3">{component.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{component.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
