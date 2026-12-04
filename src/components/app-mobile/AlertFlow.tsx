import { Flame, Waves, HeartPulse, RadioTower, Server, Siren, Smartphone, Send, WifiOff } from 'lucide-react'
import { InlineIcon } from '../InlineIcon'
import { D } from '../shared'
import { PhoneShell } from './PhoneShell'

/* ── DEMO 1: Multi-phone synchronized send flow ── */

export type FlowStep = 'idle' | 'composing' | 'sending' | 'hop1' | 'hop2' | 'delivered' | 'replied'

export const FLOW_STEPS: { id: FlowStep; label: string; desc: string }[] = [
  { id: 'idle',      label: 'Reposo',          desc: 'La red está activa y todos los nodos están conectados.' },
  { id: 'composing', label: 'Redactando',       desc: 'El vecino escribe una alerta de emergencia en su dispositivo.' },
  { id: 'sending',   label: 'Enviando',         desc: 'El mensaje se transmite por LoRa al primer repetidor.' },
  { id: 'hop1',      label: 'Repetidor 1',      desc: 'El repetidor solar recibe y reenvía la señal al siguiente nodo.' },
  { id: 'hop2',      label: 'Repetidor 2',      desc: 'Segundo salto. La señal llega al sector Putagán.' },
  { id: 'delivered', label: 'Entregado',        desc: '¡Alerta recibida por los Bomberos! El Room Server guarda una copia.' },
  { id: 'replied',   label: 'Confirmación',     desc: 'Bomberos confirman. El vecino ve la respuesta en su pantalla.' },
]

export const STEP_ORDER: FlowStep[] = ['idle','composing','sending','hop1','hop2','delivered','replied']

export function SenderPhone({ step }: { step: FlowStep }) {
  const idx = STEP_ORDER.indexOf(step)
  const alertMsg = 'Incendio forestal en sector norte. Se requiere apoyo urgente.'
  const showCursor = step === 'composing'
  const sending = step === 'sending'
  const done = idx >= STEP_ORDER.indexOf('delivered')
  const replied = step === 'replied'

  return (
    <PhoneShell accent="#C62828" title="Alerta-Mesh" badge="● LoRa">
      <div className="flex-1 flex flex-col px-3 py-3 gap-2 overflow-hidden">
        {/* top status */}
        <div className={`rounded-lg px-2.5 py-1.5 flex items-center gap-2 text-[9px] font-bold transition-all duration-500 ${sending ? 'bg-amber-900/40 border border-amber-600' : done ? 'bg-green-900/40 border border-green-600' : 'bg-[#1E293B]'}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${sending ? 'bg-amber-400' : done ? 'bg-green-400' : 'bg-[#1565C0]'}`} style={{ animation: (sending || (!done && idx > 0)) ? 'blink 1s infinite' : 'none' }} />
          <span className={sending ? 'text-amber-300' : done ? 'text-green-300' : 'text-white/50'}>
            {sending ? 'Transmitiendo vía LoRa...' : done ? 'Alerta entregada' : 'Red activa · 3 nodos'}
          </span>
        </div>

        {/* compose area */}
        <div className="bg-[#1E293B] rounded-xl p-2.5 flex-1 flex flex-col gap-2">
          <p className="text-[8px] font-bold text-[#EF5350] tracking-widest uppercase">Nueva Alerta</p>
          <div className="flex gap-1.5">
            {[Flame, Waves, HeartPulse].map((Tipo, i) => (
              <div key={i} className={`flex-1 rounded-lg py-1 text-center text-[10px] border transition-all duration-300 ${i === 0 ? 'bg-[#C62828] border-[#C62828] text-white' : 'bg-[#0F172A] border-white/10 text-white/50'}`}><Tipo aria-hidden className="size-3 mx-auto" /></div>
            ))}
          </div>
          <div className="bg-[#0F172A] rounded-lg p-2 flex-1 relative">
            <p className="text-white/80 text-[9px] leading-relaxed">
              {showCursor ? alertMsg.slice(0, 28) : alertMsg}
              {showCursor && <span className="inline-block w-0.5 h-3 bg-white ml-0.5 align-middle" style={{ animation: 'blink 0.8s infinite' }} />}
            </p>
          </div>
          <div className="text-[8px] text-white/30 text-right">→ Bomberos · Todos los nodos</div>
        </div>

        {/* send button */}
        <button className={`w-full py-2 rounded-xl text-[10px] font-bold text-white transition-all duration-500 ${sending ? 'bg-amber-600 scale-95' : done ? 'bg-green-700' : idx >= 1 ? 'bg-[#C62828]' : 'bg-[#1E293B] text-white/30'}`} style={D.fontDisplay}>
          {sending ? <><InlineIcon icon={RadioTower} />Enviando...</> : done ? '✓ Enviado' : <><InlineIcon icon={Send} />Enviar Alerta</>}
        </button>

        {/* reply */}
        {replied && (
          <div className="bg-[#1565C0]/20 border border-[#1565C0]/40 rounded-lg px-2.5 py-2 animate-fadeInUp">
            <p className="text-[8px] text-[#1565C0] font-bold mb-0.5"><InlineIcon icon={Siren} />Bomberos</p>
            <p className="text-white/70 text-[9px]">Unidad despachada. ETA 8 min.</p>
          </div>
        )}
      </div>
    </PhoneShell>
  )
}

export function ReceiverPhone({ step }: { step: FlowStep }) {
  const idx = STEP_ORDER.indexOf(step)
  const delivered = idx >= STEP_ORDER.indexOf('delivered')
  const replied = step === 'replied'

  return (
    <PhoneShell accent="#8E1A1A" title="Bomberos - Despacho" badge="Compañía">
      <div className="flex-1 flex flex-col px-3 py-3 gap-2 overflow-hidden">
        {/* signal indicator */}
        <div className="flex items-center gap-2">
          <div className={`flex-1 h-1 rounded-full transition-all duration-700 ${delivered ? 'bg-[#C62828]' : 'bg-white/10'}`} />
          <span className="text-[8px] text-white/30">{delivered ? 'señal recibida' : 'en espera...'}</span>
        </div>

        {/* incoming alert */}
        {delivered ? (
          <div className="bg-[#C62828]/20 border-2 border-[#C62828] rounded-xl p-2.5 animate-fadeInUp">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Siren aria-hidden className="size-4 shrink-0 text-[#EF5350]" />
              <div>
                <p className="text-[#EF5350] text-[9px] font-bold">ALERTA ENTRANTE</p>
                <p className="text-white/40 text-[8px]">Vecino · Sector Norte · ahora</p>
              </div>
            </div>
            <p className="text-white/80 text-[9px] leading-relaxed mb-2">Incendio forestal en sector norte. Se requiere apoyo urgente.</p>
            <div className="flex gap-1.5">
              <button className={`flex-1 py-1.5 rounded-lg text-[8px] font-bold text-white transition-all duration-300 ${replied ? 'bg-green-700' : 'bg-[#C62828]'}`}>
                {replied ? '✓ Respondido' : '✓ Confirmar'}
              </button>
              <button className="flex-1 py-1.5 rounded-lg text-[8px] font-bold text-white/60 border border-white/10">Detalles</button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-2 text-center">
            <div className="w-12 h-12 rounded-full bg-[#1E293B] flex items-center justify-center">
              <WifiOff aria-hidden className="size-5 text-white/30" />
            </div>
            <p className="text-white/20 text-[9px]">Sin alertas activas</p>
          </div>
        )}

        {/* dispatch log */}
        {delivered && (
          <div className="bg-[#1E293B] rounded-xl px-2.5 py-2 flex-1 overflow-hidden animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <p className="text-[8px] font-bold text-white/40 tracking-widest uppercase mb-1.5">Registro</p>
            {[
              { t: '14:31', txt: 'Alerta recibida vía LoRa (3 saltos)', ok: true },
              { t: '14:31', txt: 'Unidad B-3 despachada', ok: true },
              ...(replied ? [{ t: '14:32', txt: 'Confirmación enviada al vecino', ok: true }] : []),
            ].map((e, i) => (
              <div key={i} className="flex gap-1.5 items-start mb-1">
                <span className="text-green-400 text-[8px] shrink-0 mt-0.5">{e.ok ? '✓' : '…'}</span>
                <p className="text-white/50 text-[8px] leading-tight">{e.t} — {e.txt}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </PhoneShell>
  )
}

/* central animated network between the two phones */
export function NetworkBridge({ step }: { step: FlowStep }) {
  const idx = STEP_ORDER.indexOf(step)
  const nodes = [
    { id: 'rep1', x: 60, y: 80, label: 'Rep. 1', icon: RadioTower, color: '#2E7D32' },
    { id: 'server', x: 60, y: 160, label: 'Room\nServer', icon: Server, color: '#6A1B9A' },
    { id: 'rep2', x: 60, y: 240, label: 'Rep. 2', icon: RadioTower, color: '#2E7D32' },
  ]
  // which hops are lit at each step index
  // step indices: idle=0 composing=1 sending=2 hop1=3 hop2=4 delivered=5 replied=6
  const litEdge = (edge: 'send'|'hop1'|'hop2'|'reply') => {
    if (edge === 'send')  return idx === 2
    if (edge === 'hop1')  return idx === 3
    if (edge === 'hop2')  return idx === 4
    if (edge === 'reply') return idx === 6
    return false
  }
  const nodeActive = (id: string) => {
    if (id === 'rep1') return idx >= 3
    if (id === 'server') return idx >= 5
    if (id === 'rep2') return idx >= 4
    return false
  }

  return (
    <div className="flex flex-col items-center justify-center relative" style={{ width: 120 }}>
      {/* label */}
      <p className="text-white/30 text-[8px] font-bold tracking-widest uppercase mb-3 text-center">Red LoRa</p>
      <svg viewBox="0 0 120 320" style={{ width: 120, height: 320 }}>
        {/* vertical backbone */}
        <line x1="60" y1="80" x2="60" y2="240" stroke="#1E293B" strokeWidth="2" />

        {/* animated signal lines */}
        {/* sender → rep1 */}
        {[litEdge('send'), idx > 2].some(Boolean) && (
          <line x1="60" y1="30" x2="60" y2="80"
            stroke={litEdge('send') ? '#C62828' : '#C6282844'}
            strokeWidth={litEdge('send') ? 3 : 1.5}
            strokeDasharray={litEdge('send') ? '60 60' : '0'}
            strokeDashoffset={litEdge('send') ? 60 : 0}
            style={litEdge('send') ? { animation: 'travel 0.8s ease forwards' } : {}}
          />
        )}
        {/* rep1 → rep2 */}
        {idx >= 3 && (
          <line x1="60" y1="80" x2="60" y2="240"
            stroke={litEdge('hop1') || litEdge('hop2') ? '#C62828' : '#2E7D3244'}
            strokeWidth={litEdge('hop1') || litEdge('hop2') ? 3 : 1.5}
            strokeDasharray={litEdge('hop1') ? '160 160' : '0'}
            strokeDashoffset={litEdge('hop1') ? 160 : 0}
            style={litEdge('hop1') ? { animation: 'travel 0.8s ease forwards' } : {}}
          />
        )}
        {/* rep2 → receiver */}
        {idx >= 4 && (
          <line x1="60" y1="240" x2="60" y2="290"
            stroke={litEdge('hop2') ? '#C62828' : '#C6282844'}
            strokeWidth={litEdge('hop2') ? 3 : 1.5}
            strokeDasharray={litEdge('hop2') ? '50 50' : '0'}
            strokeDashoffset={litEdge('hop2') ? 50 : 0}
            style={litEdge('hop2') ? { animation: 'travel 0.8s ease forwards' } : {}}
          />
        )}
        {/* reply path (reversed, blue) */}
        {idx === 6 && (
          <line x1="60" y1="290" x2="60" y2="30"
            stroke="#1565C0" strokeWidth="2"
            strokeDasharray="260 260" strokeDashoffset="260"
            style={{ animation: 'travel 1.2s ease forwards' }}
          />
        )}

        {/* sender/receiver arrows */}
        <Smartphone x={52} y={6} size={16} color="white" opacity={idx >= 2 ? 1 : 0.2} style={{ transition: 'opacity 0.4s' }} aria-hidden />
        <Siren x={52} y={294} size={16} color="white" opacity={idx >= 5 ? 1 : 0.2} style={{ transition: 'opacity 0.4s' }} aria-hidden />

        {/* nodes */}
        {nodes.map(n => (
          <g key={n.id} style={{ transition: 'all 0.4s' }}>
            <circle cx={n.x} cy={n.y} r="20"
              fill={nodeActive(n.id) ? n.color : '#1E293B'}
              stroke={nodeActive(n.id) ? n.color : '#334155'}
              strokeWidth="2"
              style={{ transition: 'all 0.5s' }}
            />
            <n.icon x={n.x - 8} y={n.y - 8} size={16} color={nodeActive(n.id) ? 'white' : '#64748B'} aria-hidden />
            {n.label.split('\n').map((line, li) => (
              <text key={li} x={n.x + 28} y={n.y - 4 + li * 12} fontSize="8" fill={nodeActive(n.id) ? 'white' : '#334155'} fontFamily="'Outfit',sans-serif" fontWeight="600" style={{ transition: 'fill 0.4s' }}>{line}</text>
            ))}
          </g>
        ))}

        {/* hop labels */}
        {idx === 3 && <text x="84" y="130" fontSize="7" fill="#C62828" fontFamily="'Outfit',sans-serif" fontWeight="700" className="animate-fadeInUp">salto 1</text>}
        {idx === 4 && <text x="84" y="200" fontSize="7" fill="#C62828" fontFamily="'Outfit',sans-serif" fontWeight="700" className="animate-fadeInUp">salto 2</text>}
      </svg>
    </div>
  )
}
