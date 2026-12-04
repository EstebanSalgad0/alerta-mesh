import { RadioTower, Signal, Zap, Leaf, Siren, TriangleAlert } from 'lucide-react'
import { InlineIcon } from '../InlineIcon'
import { useState } from 'react'
import { D } from '../shared'
import { PhoneShell } from './PhoneShell'

/* ── DEMO 3: Disaster comparison (2 phones side by side) ── */
export function DisasterComparison() {
  const [active, setActive] = useState(false)
  const [showMesh, setShowMesh] = useState(true)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-2 mb-2">
        {[true, false].map(m => (
          <button key={String(m)} onClick={() => setShowMesh(m)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${showMesh === m ? (m ? 'bg-[#1565C0] text-white' : 'bg-[#C62828] text-white') : 'bg-white/10 text-white/50'}`}
            style={D.fontDisplay}>
            {m ? <><InlineIcon icon={RadioTower} />Alerta-Mesh</> : <><InlineIcon icon={Signal} />Red Tradicional</>}
          </button>
        ))}
      </div>

      <div className="flex gap-8 items-end">
        {/* Phone 1 – affected */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-white/40 text-[9px] font-bold uppercase tracking-wider">Vecino Rural</p>
          <PhoneShell accent={active ? '#B45309' : '#1565C0'} title="Vecino" badge={active ? (showMesh ? '● offline→online' : '✗ sin señal') : '● activo'}>
            <div className="flex-1 flex flex-col px-3 py-3 gap-2 justify-center items-center">
              {!active ? (
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-green-900/30 border border-green-600 flex items-center justify-center text-xl mx-auto mb-2">✓</div>
                  <p className="text-green-400 text-[9px] font-bold">Conectado</p>
                  <p className="text-white/30 text-[8px]">Señal normal</p>
                </div>
              ) : showMesh ? (
                <div className="w-full animate-fadeInUp">
                  <div className="bg-amber-900/30 border border-amber-600 rounded-xl p-2 mb-2">
                    <p className="text-amber-400 text-[8px] font-bold"><InlineIcon icon={Zap} />Nodo intermedio caído</p>
                    <p className="text-white/50 text-[8px]">Buscando ruta alternativa...</p>
                  </div>
                  <div className="bg-green-900/30 border border-green-600 rounded-xl p-2">
                    <p className="text-green-400 text-[8px] font-bold">✓ Ruta alternativa encontrada</p>
                    <p className="text-white/50 text-[8px]">Comunicación activa (2 saltos)</p>
                  </div>
                </div>
              ) : (
                <div className="text-center animate-fadeInUp">
                  <div className="w-10 h-10 rounded-full bg-red-900/30 border border-red-600 flex items-center justify-center text-xl mx-auto mb-2">✗</div>
                  <p className="text-red-400 text-[9px] font-bold">Sin señal</p>
                  <p className="text-white/30 text-[8px]">Antena central caída</p>
                  <div className="mt-2 flex justify-center gap-0.5">
                    {[3,5,7,9].map(h => <div key={h} className="w-0.5 rounded-sm bg-red-900/60" style={{ height: h }} />)}
                  </div>
                </div>
              )}
            </div>
          </PhoneShell>
        </div>

        {/* center icon */}
        <div className="flex flex-col items-center gap-3 pb-10">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${active ? 'bg-red-900/40 border-2 border-red-600' : 'bg-[#1E293B]'}`}>
            {active ? <Zap aria-hidden className="size-5 text-red-400" /> : <Leaf aria-hidden className="size-5 text-green-400" />}
          </div>
          <div className="w-px h-8 bg-white/10" />
          <p className="text-white/20 text-[8px] font-bold uppercase tracking-wider text-center">{active ? 'Desastre\nactivo' : 'Sin\ndesastre'}</p>
        </div>

        {/* Phone 2 – bomberos */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-white/40 text-[9px] font-bold uppercase tracking-wider">Bomberos</p>
          <PhoneShell accent="#8E1A1A" title="Despacho" badge={active && showMesh ? '● alerta' : undefined}>
            <div className="flex-1 flex flex-col px-3 py-3 gap-2 justify-center items-center">
              {!active ? (
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-green-900/30 border border-green-600 flex items-center justify-center text-xl mx-auto mb-2">✓</div>
                  <p className="text-green-400 text-[9px] font-bold">En espera</p>
                  <p className="text-white/30 text-[8px]">Red activa</p>
                </div>
              ) : showMesh ? (
                <div className="w-full animate-fadeInUp">
                  <div className="bg-[#C62828]/20 border border-[#C62828] rounded-xl p-2">
                    <p className="text-[#EF5350] text-[8px] font-bold mb-1"><InlineIcon icon={Siren} />ALERTA RECIBIDA</p>
                    <p className="text-white/60 text-[8px]">Vecino · Sector Norte</p>
                    <p className="text-white/80 text-[8px] mt-1 leading-relaxed">Incendio forestal reportado</p>
                    <p className="text-green-400 text-[7px] mt-1">✓ Vía red LoRa alternativa</p>
                  </div>
                </div>
              ) : (
                <div className="text-center animate-fadeInUp">
                  <div className="w-10 h-10 rounded-full bg-red-900/30 border border-red-600 flex items-center justify-center text-xl mx-auto mb-2">✗</div>
                  <p className="text-red-400 text-[9px] font-bold">Sin comunicación</p>
                  <p className="text-white/30 text-[8px]">Antena del sector caída</p>
                  <p className="text-[#EF5350] text-[7px] mt-1"><InlineIcon icon={TriangleAlert} />No se pueden recibir alertas</p>
                </div>
              )}
            </div>
          </PhoneShell>
        </div>
      </div>

      <button onClick={() => setActive(!active)}
        className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${active ? 'bg-green-700 text-white hover:bg-green-800' : 'bg-[#C62828] text-white hover:bg-[#8E1A1A]'}`}
        style={D.fontDisplay}>
        {active ? '↺ Restablecer red' : <><InlineIcon icon={Zap} />Simular desastre</>}
      </button>
      {active && (
        <p className="text-center text-sm text-white/70 animate-fadeInUp" style={D.fontDisplay}>
          <span className="text-[#1565C0] font-bold">Alerta-Mesh</span> {showMesh ? 'mantiene la comunicación con ruta alternativa' : '—'} &nbsp;
          <span className="text-[#C62828] font-bold">Red tradicional</span> {!showMesh ? 'pierde toda comunicación' : '—'}
        </p>
      )}
    </div>
  )
}
