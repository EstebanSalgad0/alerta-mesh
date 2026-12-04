import { Send, Database, Zap, Play, Pause } from 'lucide-react'
import { InlineIcon } from '../InlineIcon'
import { useState, useEffect } from 'react'
import { D } from '../shared'
import { FLOW_STEPS, STEP_ORDER, SenderPhone, ReceiverPhone, NetworkBridge, type FlowStep } from './AlertFlow'
import { OfflineDemo } from './OfflineDemo'
import { DisasterComparison } from './DisasterComparison'

/* ── Main App Móvil section ── */
export function AppMobileSection() {
  const [flowStep, setFlowStep] = useState<FlowStep>('idle')
  const [autoPlay, setAutoPlay] = useState(false)
  const [tab, setTab] = useState<'flow'|'offline'|'compare'>('flow')

  const stepIdx = STEP_ORDER.indexOf(flowStep)
  const currentMeta = FLOW_STEPS[stepIdx]

  // auto-advance
  useEffect(() => {
    if (!autoPlay || tab !== 'flow') return
    if (flowStep === 'replied') {
      const t = setTimeout(() => { setFlowStep('idle'); setAutoPlay(false) }, 1800)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setFlowStep(STEP_ORDER[stepIdx + 1]), 1100)
    return () => clearTimeout(t)
  }, [autoPlay, flowStep, stepIdx, tab])

  const advance = () => {
    if (flowStep === 'replied') { setFlowStep('idle'); return }
    setFlowStep(STEP_ORDER[stepIdx + 1])
  }

  return (
    <section id="app-movil" className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-[#EF5350] text-xs font-bold tracking-widest uppercase">Diseños Interactivos</span>
          <h2 style={D.fontDisplay} className="text-white font-bold text-4xl lg:text-5xl mt-2 leading-tight">
            Ve la red en tus manos
          </h2>
          <p className="text-white/50 mt-4 text-base max-w-xl leading-relaxed">
            Tres demostraciones interactivas para entender cómo funciona Alerta-Mesh desde la perspectiva del usuario real.
          </p>
        </div>

        {/* tab selector */}
        <div className="flex flex-wrap gap-2 mb-10">
          {[
            { id: 'flow',    label: 'Flujo de Alerta', icon: Send, desc: 'De vecino a bomberos, paso a paso' },
            { id: 'offline', label: 'Offline-first', icon: Database, desc: 'Sin cobertura → mensaje guardado → entregado' },
            { id: 'compare', label: 'Comparativa Desastre', icon: Zap, desc: 'Mesh vs. red tradicional bajo fallo' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id as typeof tab)}
              className={`flex flex-col px-5 py-3 rounded-2xl text-left border-2 transition-all ${tab === t.id ? 'border-[#C62828] bg-[#C62828]/10' : 'border-white/10 bg-white/5 hover:border-white/20'}`}>
              <span className="text-sm font-bold text-white" style={D.fontDisplay}><InlineIcon icon={t.icon} />{t.label}</span>
              <span className="text-[10px] text-white/40 mt-0.5">{t.desc}</span>
            </button>
          ))}
        </div>

        {/* ── TAB: flow ── */}
        {tab === 'flow' && (
          <div className="flex flex-col items-center gap-8">
            {/* step progress */}
            <div className="flex items-center gap-1 w-full max-w-2xl">
              {FLOW_STEPS.map((s, i) => (
                <button key={s.id} onClick={() => setFlowStep(s.id)}
                  className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${i <= stepIdx ? 'bg-[#C62828]' : 'bg-white/10'}`} />
              ))}
            </div>

            {/* annotation */}
            <div className="text-center">
              <p className="text-[#EF5350] text-xs font-bold tracking-wider uppercase mb-1">Paso {stepIdx + 1} de {FLOW_STEPS.length} · {currentMeta.label}</p>
              <p className="text-white/60 text-sm max-w-md">{currentMeta.desc}</p>
            </div>

            {/* three-column layout: sender | network | receiver */}
            <div className="flex flex-col lg:flex-row items-center gap-6 justify-center w-full">
              {/* sender side */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#1565C0]" />
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Vecino — Emisor</p>
                </div>
                <SenderPhone step={flowStep} />
                {/* annotation arrow */}
                {flowStep === 'composing' && (
                  <div className="bg-[#C62828]/20 border border-[#C62828]/40 rounded-xl px-3 py-2 text-center max-w-[200px] animate-fadeInUp">
                    <p className="text-[#EF5350] text-[9px] font-bold">↑ Redactando</p>
                    <p className="text-white/50 text-[9px]">Formulario simplificado para alta presión</p>
                  </div>
                )}
                {flowStep === 'sending' && (
                  <div className="bg-amber-900/20 border border-amber-600/40 rounded-xl px-3 py-2 text-center max-w-[200px] animate-fadeInUp">
                    <p className="text-amber-400 text-[9px] font-bold">↑ Transmitiendo</p>
                    <p className="text-white/50 text-[9px]">Radio LoRa · sin internet</p>
                  </div>
                )}
              </div>

              {/* network bridge */}
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#2E7D32]" />
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Red LoRa</p>
                </div>
                <NetworkBridge step={flowStep} />
                {(flowStep === 'hop1' || flowStep === 'hop2') && (
                  <div className="bg-[#2E7D32]/20 border border-[#2E7D32]/40 rounded-xl px-3 py-2 text-center max-w-[120px] animate-fadeInUp">
                    <p className="text-green-400 text-[9px] font-bold">Salto LoRa</p>
                    <p className="text-white/40 text-[9px]">~{flowStep === 'hop1' ? '5' : '10'} km</p>
                  </div>
                )}
              </div>

              {/* receiver side */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#C62828]" />
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Bomberos — Receptor</p>
                </div>
                <ReceiverPhone step={flowStep} />
                {flowStep === 'delivered' && (
                  <div className="bg-green-900/20 border border-green-600/40 rounded-xl px-3 py-2 text-center max-w-[200px] animate-fadeInUp">
                    <p className="text-green-400 text-[9px] font-bold">↑ Recibido</p>
                    <p className="text-white/50 text-[9px]">Alerta con trazabilidad completa</p>
                  </div>
                )}
                {flowStep === 'replied' && (
                  <div className="bg-[#1565C0]/20 border border-[#1565C0]/40 rounded-xl px-3 py-2 text-center max-w-[200px] animate-fadeInUp">
                    <p className="text-[#60A5FA] text-[9px] font-bold">↑ Confirmaron</p>
                    <p className="text-white/50 text-[9px]">Respuesta visible en ambos dispositivos</p>
                  </div>
                )}
              </div>
            </div>

            {/* controls */}
            <div className="flex items-center gap-3">
              <button onClick={() => { setFlowStep('idle'); setAutoPlay(false) }}
                className="px-4 py-2 rounded-full text-xs font-bold border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-all" style={D.fontDisplay}>
                ↺
              </button>
              <button onClick={() => { setAutoPlay(!autoPlay); if (!autoPlay && flowStep === 'idle') setFlowStep('composing') }}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${autoPlay ? 'bg-amber-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`} style={D.fontDisplay}>
                {autoPlay ? <><InlineIcon icon={Pause} />Pausar</> : <><InlineIcon icon={Play} />Auto</>}
              </button>
              <button onClick={advance}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${flowStep === 'replied' ? 'bg-[#1565C0] text-white' : 'bg-[#C62828] text-white hover:bg-[#8E1A1A]'}`} style={D.fontDisplay}>
                {flowStep === 'replied' ? '↺ Reiniciar' : flowStep === 'idle' ? <><InlineIcon icon={Play} />Iniciar</> : 'Siguiente →'}
              </button>
            </div>
          </div>
        )}

        {/* ── TAB: offline ── */}
        {tab === 'offline' && (
          <div className="animate-fadeInUp w-full overflow-x-auto pb-4">
            <div className="min-w-[700px]">
              <OfflineDemo />
            </div>
          </div>
        )}

        {/* ── TAB: compare ── */}
        {tab === 'compare' && (
          <div className="animate-fadeInUp w-full overflow-x-auto pb-4">
            <div className="min-w-[650px]">
              <DisasterComparison />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
