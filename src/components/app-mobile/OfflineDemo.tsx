import { TriangleAlert, Database, RefreshCw, Send, MessageSquare, X, RadioTower, Smartphone, Siren, Zap, Bell, Calendar, WifiOff } from 'lucide-react'
import { InlineIcon } from '../InlineIcon'
import { useState } from 'react'
import { D } from '../shared'
import { PhoneShell } from './PhoneShell'

/* ── DEMO 2: Offline-first phone mockup ── */
type OfflineStep = 'normal' | 'nodeFail' | 'storing' | 'reconnect' | 'delivered'

export function OfflineDemo() {
  const [step, setStep] = useState<OfflineStep>('normal')
  const OSTEPS: OfflineStep[] = ['normal','nodeFail','storing','reconnect','delivered']

  const advance = () => {
    const i = OSTEPS.indexOf(step)
    if (i < OSTEPS.length - 1) setStep(OSTEPS[i + 1])
    else setStep('normal')
  }

  const descriptions: Record<OfflineStep, string> = {
    normal:     'La red está activa. El vecino envía un mensaje a Bomberos.',
    nodeFail:   'El repetidor intermedio pierde señal por el desastre.',
    storing:    'Sin ruta disponible, el Room Server local guarda el mensaje.',
    reconnect:  'El repetidor se restaura. La red se reorganiza automáticamente.',
    delivered:  '¡Mensaje entregado! El vecino recibe confirmación.',
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="grid grid-cols-3 gap-4 items-center">
        {/* Sender */}
        <PhoneShell accent="#1565C0" title="Vecino · LoRa" badge={step === 'nodeFail' ? 'sin ruta' : '● activo'}>
          <div className="flex-1 flex flex-col px-3 py-3 gap-2">
            <div className={`rounded-lg p-2 border transition-all duration-500 ${step === 'nodeFail' ? 'border-amber-600 bg-amber-900/20' : step === 'delivered' ? 'border-green-600 bg-green-900/20' : 'border-white/10 bg-[#1E293B]'}`}>
              <p className="text-[8px] font-bold mb-1" style={{ color: step === 'nodeFail' ? '#FCD34D' : step === 'delivered' ? '#4ADE80' : '#94A3B8' }}>
                {step === 'nodeFail' ? <><InlineIcon icon={TriangleAlert} />Sin cobertura directa</> : step === 'storing' ? <><InlineIcon icon={Database} />Guardando en Room Server</> : step === 'reconnect' ? <><InlineIcon icon={RefreshCw} />Reconectando...</> : step === 'delivered' ? '✓ Entregado' : <><InlineIcon icon={Send} />Mensaje listo</>}
              </p>
              <p className="text-white/60 text-[8px] leading-relaxed"><InlineIcon icon={MessageSquare} />"Sector norte sin luz. Activamos protocolo de evacuación."</p>
            </div>
            <div className="flex-1 bg-[#1E293B] rounded-xl p-2">
              <p className="text-white/30 text-[7px] font-bold mb-1.5 uppercase tracking-wider">Cola de envío</p>
              {['normal','storing','reconnect'].includes(step) && (
                <div className={`flex items-center gap-1.5 p-1.5 rounded-lg text-[8px] ${step === 'storing' ? 'bg-purple-900/40 text-purple-300' : step === 'reconnect' ? 'bg-amber-900/30 text-amber-300' : 'bg-[#0F172A] text-white/40'}`}>
                  <InlineIcon icon={step === 'storing' ? Database : step === 'reconnect' ? RefreshCw : Send} className="" />
                  <span>{step === 'storing' ? 'Pendiente — Room Server' : step === 'reconnect' ? 'Reenviando...' : '1 mensaje en cola'}</span>
                </div>
              )}
              {step === 'delivered' && <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-green-900/30 text-green-300 text-[8px]"><span>✓</span><span>Entregado a Bomberos</span></div>}
            </div>
          </div>
        </PhoneShell>

        {/* Network column */}
        <div className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 80 200" style={{ width: 80 }} aria-label="Red offline">
            {/* rep node */}
            <circle cx="40" cy="80" r="22"
              fill={step === 'nodeFail' || step === 'storing' ? '#7F1D1D' : step === 'reconnect' || step === 'delivered' ? '#2E7D32' : '#1E293B'}
              stroke={step === 'nodeFail' || step === 'storing' ? '#EF4444' : step === 'reconnect' || step === 'delivered' ? '#4ADE80' : '#334155'}
              strokeWidth="2" style={{ transition: 'all 0.6s' }}
            />
            {step === 'nodeFail' || step === 'storing'
              ? <X x={31} y={71} size={18} color="white" aria-hidden />
              : <RadioTower x={31} y={71} size={18} color="white" aria-hidden />}
            <text x="40" y="118" textAnchor="middle" fontSize="8" fill="white" fontFamily="'Outfit',sans-serif" fontWeight="600" opacity="0.6">Repetidor</text>

            {/* up/down lines */}
            <line x1="40" y1="20" x2="40" y2="58"
              stroke={step === 'nodeFail' || step === 'storing' ? '#EF444433' : step === 'reconnect' || step === 'delivered' ? '#4ADE80' : '#334155'}
              strokeWidth="2" strokeDasharray="5 3" style={{ transition: 'stroke 0.5s' }} />
            <line x1="40" y1="102" x2="40" y2="150"
              stroke={step === 'nodeFail' || step === 'storing' ? '#EF444433' : step === 'reconnect' || step === 'delivered' ? '#4ADE80' : '#334155'}
              strokeWidth="2" strokeDasharray="5 3" style={{ transition: 'stroke 0.5s' }} />

            <Smartphone x={33} y={3} size={14} color="white" aria-hidden />
            <Siren x={33} y={156} size={14} color="white" aria-hidden />

            {/* room server bubble */}
            {(step === 'storing' || step === 'reconnect') && (
              <g className="animate-fadeInUp">
                <rect x="44" y="55" width="34" height="24" rx="5" fill="#6A1B9A" opacity="0.9" />
                <text x="61" y="64" textAnchor="middle" fontSize="7" fill="white" fontFamily="'Outfit',sans-serif" fontWeight="700">Room</text>
                <text x="61" y="74" textAnchor="middle" fontSize="7" fill="white" fontFamily="'Outfit',sans-serif">Server</text>
              </g>
            )}
          </svg>
          <p className="text-white/30 text-[8px] text-center leading-tight max-w-[80px]">
            {step === 'nodeFail' ? <><InlineIcon icon={Zap} />Nodo caído</> : step === 'storing' ? <><InlineIcon icon={Database} />Ruta alternativa</> : step === 'reconnect' ? <><InlineIcon icon={RefreshCw} />Restaurando</> : step === 'delivered' ? '✓ Online' : 'Red activa'}
          </p>
        </div>

        {/* Receiver */}
        <PhoneShell accent="#8E1A1A" title="Bomberos" badge={step === 'delivered' ? '● 1' : undefined}>
          <div className="flex-1 flex flex-col px-3 py-3 gap-2 items-center justify-center">
            {step === 'delivered' ? (
              <div className="w-full animate-fadeInUp">
                <div className="bg-[#C62828]/20 border border-[#C62828] rounded-xl p-2.5 mb-2">
                  <p className="text-[#EF5350] text-[8px] font-bold mb-1"><InlineIcon icon={Bell} />MENSAJE RECIBIDO</p>
                  <p className="text-white/70 text-[8px] leading-relaxed">"Sector norte sin luz. Activamos protocolo de evacuación."</p>
                  <p className="text-white/30 text-[7px] mt-1"><InlineIcon icon={Calendar} />Enviado 14:23 — Entregado 14:31</p>
                </div>
                <div className="bg-green-900/30 rounded-lg p-2 text-[8px] text-green-400 text-center font-bold">
                  ✓ Entregado después de reconexión
                </div>
              </div>
            ) : (
              <div className="text-center opacity-30">
                <WifiOff aria-hidden className="size-7 mx-auto mb-2 text-white" />
                <p className="text-white/50 text-[9px]">Sin mensajes</p>
              </div>
            )}
          </div>
        </PhoneShell>
      </div>

      {/* stepper */}
      <div className="flex items-center gap-2">
        {OSTEPS.map((s, i) => (
          <button key={s} onClick={() => setStep(s)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${step === s ? 'bg-[#C62828] scale-125' : i < OSTEPS.indexOf(step) ? 'bg-[#C62828]/40' : 'bg-white/10'}`} />
        ))}
      </div>
      <div className="text-center max-w-xs">
        <p className="text-white font-semibold text-sm mb-1" style={D.fontDisplay}>{OSTEPS.indexOf(step) + 1}. {['Red activa', 'Nodo cae', 'Room Server', 'Reconexión', 'Entregado'][OSTEPS.indexOf(step)]}</p>
        <p className="text-white/50 text-xs leading-relaxed">{descriptions[step]}</p>
      </div>
      <button onClick={advance} className="px-6 py-2.5 rounded-full text-sm font-bold transition-all bg-[#C62828] text-white hover:bg-[#8E1A1A]" style={D.fontDisplay}>
        {step === 'delivered' ? '↺ Reiniciar' : 'Siguiente →'}
      </button>
    </div>
  )
}
