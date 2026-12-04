import { User, RadioTower, Server, Siren, TriangleAlert, ClipboardList, Database, PowerOff, Play, LoaderCircle, type LucideIcon } from 'lucide-react'
import { InlineIcon } from './InlineIcon'
import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { D } from './shared'

// ─── Simulador de red ─────────────────────────────────────────────────────────
type NodeState = 'idle' | 'sending' | 'receiving' | 'offline'

interface NetworkNode {
  id: string
  x: number
  y: number
  label: string
  sublabel: string
  icon: LucideIcon
  color: string
  type: 'user' | 'repeater' | 'server' | 'emergency'
}

const NETWORK_NODES: NetworkNode[] = [
  { id: 'vecino1', x: 60, y: 200, label: 'Vecino', sublabel: 'Nodo Móvil', icon: User, color: '#1565C0', type: 'user' },
  { id: 'rep1', x: 160, y: 100, label: 'Repetidor', sublabel: 'Solar LoRa', icon: RadioTower, color: '#2E7D32', type: 'repeater' },
  { id: 'rep2', x: 280, y: 120, label: 'Repetidor', sublabel: 'Solar LoRa', icon: RadioTower, color: '#2E7D32', type: 'repeater' },
  { id: 'server', x: 220, y: 240, label: 'Room Server', sublabel: 'Sin internet', icon: Server, color: '#6A1B9A', type: 'server' },
  { id: 'bomberos', x: 360, y: 220, label: 'Bomberos', sublabel: 'Compañía', icon: Siren, color: '#C62828', type: 'emergency' },
]

const EDGES = [
  ['vecino1', 'rep1'], ['rep1', 'rep2'], ['rep1', 'server'], ['rep2', 'server'],
  ['rep2', 'bomberos'], ['server', 'bomberos'],
]

const SCENARIOS = [
  {
    id: 'alert',
    label: 'Alerta de Emergencia',
    icon: TriangleAlert,
    desc: 'Un vecino envía una alerta al Cuerpo de Bomberos',
    path: ['vecino1', 'rep1', 'rep2', 'bomberos'],
    color: '#C62828',
    messages: [
      { from: 'vecino1', text: 'ALERTA: Incendio en sector norte' },
      { from: 'rep1', text: 'Reenviando → Repetidor 2' },
      { from: 'rep2', text: 'Transmitiendo → Bomberos' },
      { from: 'bomberos', text: '✓ Alerta recibida. Unidad despachada.' },
    ],
  },
  {
    id: 'status',
    label: 'Reporte de Estado',
    icon: ClipboardList,
    desc: 'Bomberos solicitan estado de zonas remotas',
    path: ['bomberos', 'rep2', 'rep1', 'vecino1'],
    color: '#1565C0',
    messages: [
      { from: 'bomberos', text: 'Solicitud: Estado sector norte' },
      { from: 'rep2', text: 'Propagando consulta...' },
      { from: 'rep1', text: 'Retransmitiendo...' },
      { from: 'vecino1', text: '✓ Zona norte: sin novedades' },
    ],
  },
  {
    id: 'offline',
    label: 'Mensaje Sin Conexión',
    icon: Database,
    desc: 'Mensaje guardado y entregado cuando el nodo se reconecta',
    path: ['vecino1', 'rep1', 'server', 'bomberos'],
    color: '#6A1B9A',
    messages: [
      { from: 'vecino1', text: 'Enviando mensaje sin cobertura directa...' },
      { from: 'rep1', text: 'Reenviando → Room Server' },
      { from: 'server', text: 'Guardando en Room Server local' },
      { from: 'bomberos', text: '✓ Mensaje entregado al reconectarse' },
    ],
  },
]

function findRoute(start: string, end: string, offlineNode: string | null) {
  if (start === offlineNode || end === offlineNode) return []
  const queue: string[][] = [[start]]
  const visited = new Set([start])

  while (queue.length) {
    const path = queue.shift()!
    const current = path[path.length - 1]
    if (current === end) return path
    const neighbors = EDGES.flatMap(([a, b]) => a === current ? [b] : b === current ? [a] : [])
    for (const neighbor of neighbors) {
      if (neighbor !== offlineNode && !visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push([...path, neighbor])
      }
    }
  }
  return []
}

export function NetworkSimulator() {
  const [scenario, setScenario] = useState(0)
  const [step, setStep] = useState(-1)
  const [running, setRunning] = useState(false)
  const [offlineNode, setOfflineNode] = useState<string | null>(null)
  const [log, setLog] = useState<{ from: string; text: string }[]>([])
  const [result, setResult] = useState<'idle' | 'success' | 'blocked'>('idle')
  const timers = useRef<number[]>([])

  const sc = SCENARIOS[scenario]
  const route = useMemo(() => {
    const preferredAvailable = sc.path.every(id => id !== offlineNode) && sc.path.slice(1).every((id, index) =>
      EDGES.some(([a, b]) => (a === sc.path[index] && b === id) || (b === sc.path[index] && a === id))
    )
    if (preferredAvailable) return sc.path
    return findRoute(sc.path[0], sc.path[sc.path.length - 1], offlineNode)
  }, [sc, offlineNode])

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const getNodeState = (nodeId: string): NodeState => {
    if (nodeId === offlineNode) return 'offline'
    if (step < 0) return 'idle'
    const idx = route.indexOf(nodeId)
    if (idx === step) return 'sending'
    if (idx < step && idx >= 0) return 'receiving'
    return 'idle'
  }

  const run = useCallback(() => {
    if (running) return
    clearTimers()
    setLog([])
    setResult('idle')
    if (route.length === 0) {
      setStep(-1)
      setResult('blocked')
      return
    }
    setRunning(true)
    setStep(0)
    let s = 0
    const advance = () => {
      if (s >= route.length) {
        setRunning(false)
        setStep(-1)
        setResult('success')
        return
      }
      const nodeId = route[s]
      const node = NETWORK_NODES.find(n => n.id === nodeId)!
      setStep(s)
      // En una ruta alternativa solo conservan su mensaje el origen y el destino
      const keepsMessage = route === sc.path || s === 0 || s === route.length - 1
      const preferredMessage = keepsMessage ? sc.messages.find(m => m.from === nodeId)?.text : undefined
      const text = preferredMessage ?? (s === route.length - 1
        ? 'Mensaje recibido correctamente por el destino.'
        : s === 0
          ? 'Mensaje ingresado a la red.'
          : `Ruta alternativa: ${node.label} reenvía el mensaje.`)
      setLog(prev => [...prev, { from: nodeId, text }])
      s++
      timers.current.push(window.setTimeout(advance, 900))
    }
    timers.current.push(window.setTimeout(advance, 200))
  }, [clearTimers, route, running, sc])

  const reset = useCallback(() => {
    clearTimers()
    setStep(-1)
    setLog([])
    setRunning(false)
    setResult('idle')
  }, [clearTimers])

  const toggleOffline = (id: string) => {
    if (running) return
    setOfflineNode(prev => prev === id ? null : id)
    reset()
  }

  const getEdgeColor = (a: string, b: string) => {
    const pathIdx_a = route.indexOf(a)
    const pathIdx_b = route.indexOf(b)
    if (pathIdx_a >= 0 && pathIdx_b >= 0 && Math.abs(pathIdx_a - pathIdx_b) === 1) {
      const minIdx = Math.min(pathIdx_a, pathIdx_b)
      if (step > minIdx) return sc.color
    }
    return '#CBD5E1'
  }

  const edgeActive = (a: string, b: string) => {
    const pathIdx_a = route.indexOf(a)
    const pathIdx_b = route.indexOf(b)
    if (pathIdx_a >= 0 && pathIdx_b >= 0 && Math.abs(pathIdx_a - pathIdx_b) === 1) {
      const minIdx = Math.min(pathIdx_a, pathIdx_b)
      return step === minIdx + 1
    }
    return false
  }

  return (
    <section id="simulador" className="py-24 bg-[#212121]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <span className="text-[#EF5350] text-xs font-bold tracking-widest uppercase">Simulador Interactivo</span>
          <h2 style={D.fontDisplay} className="text-white font-bold text-4xl lg:text-5xl mt-2 leading-tight">
            Observa la red en acción
          </h2>
          <p className="text-white/60 mt-3 text-base max-w-xl">
            Selecciona un escenario y ejecuta la simulación. Haz clic en un nodo para ponerlo offline y ver cómo la red reacciona.
          </p>
        </div>

        {/* Scenario selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {SCENARIOS.map((sc, i) => (
            <button key={i} onClick={() => { reset(); setScenario(i) }}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border-2 ${scenario === i ? 'text-white border-transparent' : 'bg-transparent text-white/60 border-white/10 hover:border-white/30'}`}
              style={{ ...(scenario === i ? { background: sc.color, borderColor: sc.color } : {}), ...D.fontDisplay }}>
              <InlineIcon icon={sc.icon} />{sc.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Network diagram */}
          <div className="lg:col-span-2 bg-[#1a1a2e] rounded-3xl p-6">
            <p className="text-white/40 text-xs font-medium mb-4 tracking-wider uppercase">Red de nodos · Haz clic en un nodo para ponerlo offline</p>
            <svg viewBox="0 0 420 300" className="w-full" aria-label="Simulador de red">
              {/* Edges */}
              {EDGES.map(([a, b], i) => {
                const na = NETWORK_NODES.find(n => n.id === a)!
                const nb = NETWORK_NODES.find(n => n.id === b)!
                const active = edgeActive(a, b)
                const color = getEdgeColor(a, b)
                const len = Math.hypot(nb.x - na.x, nb.y - na.y)
                return (
                  <g key={i}>
                    <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke={color} strokeWidth={active ? 2.5 : 1.5} strokeDasharray={step < 0 ? '6 4' : '0'} opacity={active ? 1 : 0.35} style={{ transition: 'all 0.3s' }} />
                    {active && <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke={sc.color} strokeWidth="3" strokeDasharray={`${len} ${len}`} strokeDashoffset={len} style={{ animation: 'travel 0.9s ease forwards' }} />}
                  </g>
                )
              })}
              {/* Nodes */}
              {NETWORK_NODES.map(n => {
                const state = getNodeState(n.id)
                const isOffline = state === 'offline'
                const isSending = state === 'sending'
                const isReceiving = state === 'receiving'
                const NodeIcon = isOffline ? PowerOff : n.icon
                return (
                  <g key={n.id} onClick={() => toggleOffline(n.id)} className="cursor-pointer" style={{ transition: 'all 0.3s' }}>
                    {(isSending || isReceiving) && <circle cx={n.x} cy={n.y} r="36" fill="none" stroke={sc.color} strokeWidth="2" opacity="0.45" />}
                    <circle cx={n.x} cy={n.y} r="30"
                      fill={isOffline ? '#333' : isSending ? sc.color : isReceiving ? `${sc.color}44` : '#1E293B'}
                      stroke={isOffline ? '#555' : isSending ? sc.color : isReceiving ? sc.color : n.color}
                      strokeWidth={isSending ? 3 : 2}
                      style={{ transition: 'all 0.3s' }}
                    />
                    <NodeIcon x={n.x - 13} y={n.y - 13} size={26} strokeWidth={1.75} color={isOffline ? '#777' : '#F1F5F9'} aria-hidden />
                    <text x={n.x} y={n.y + 48} textAnchor="middle" fontSize="9" fill={isOffline ? '#666' : 'white'} fontFamily="'Outfit',sans-serif" fontWeight="700">{n.label}</text>
                    <text x={n.x} y={n.y + 59} textAnchor="middle" fontSize="7.5" fill={isOffline ? '#555' : '#94A3B8'} fontFamily="'Inter',sans-serif">{isOffline ? 'OFFLINE' : n.sublabel}</text>
                  </g>
                )
              })}
            </svg>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
              <button onClick={run} disabled={running}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${running ? 'opacity-50 cursor-wait' : 'hover:opacity-90'}`}
                style={{ ...(running ? { background: '#333', color: '#666' } : { background: sc.color, color: 'white' }), ...D.fontDisplay }}>
                {running ? <><InlineIcon icon={LoaderCircle} className="mr-[0.4em] animate-spin" />Transmitiendo...</> : <><InlineIcon icon={Play} />Ejecutar Escenario</>}
              </button>
              <button onClick={reset} className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-all" style={D.fontDisplay}>
                ↺ Reset
              </button>
            </div>
          </div>

          {/* Log + legend */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#0F172A] rounded-3xl p-5 flex-1">
              <p className="text-white/40 text-xs font-medium mb-3 tracking-wider uppercase">Registro de transmisión</p>
              <div className="space-y-2 min-h-[160px]">
                {log.length === 0 && (
                  <p className="text-white/20 text-sm italic">Ejecuta un escenario para ver el flujo de mensajes...</p>
                )}
                {log.map((entry, i) => {
                  const node = NETWORK_NODES.find(n => n.id === entry.from)
                  return (
                    <div key={i} className="flex gap-2 items-start animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                      {node && <node.icon aria-hidden className="size-4 shrink-0 mt-0.5" style={{ color: node.color }} />}
                      <div>
                        <p className="text-xs font-bold" style={{ color: node?.color }}>{node?.label}</p>
                        <p className="text-white/70 text-xs leading-relaxed">{entry.text}</p>
                      </div>
                    </div>
                  )
                })}
                {result === 'success' && (
                  <div className="mt-3 p-2 rounded-lg bg-green-900/30 border border-green-800 text-green-400 text-xs font-medium animate-fadeInUp">
                    Transmisión completada{offlineNode ? ' mediante una ruta disponible' : ''}.
                  </div>
                )}
                {result === 'blocked' && (
                  <div className="mt-3 p-2 rounded-lg bg-red-900/30 border border-red-800 text-red-300 text-xs font-medium animate-fadeInUp">
                    No existe una ruta disponible. Reactiva el nodo de origen o destino para continuar.
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#1a1a2e] rounded-2xl p-4">
              <p className="text-white/40 text-xs font-medium mb-3 tracking-wider uppercase">Escenario activo</p>
              <p style={{ color: sc.color, ...D.fontDisplay }} className="font-bold text-sm mb-1"><InlineIcon icon={sc.icon} />{sc.label}</p>
              <p className="text-white/50 text-xs leading-relaxed">{sc.desc}</p>
              <div className="mt-3 pt-3 border-t border-white/10">
                <p className="text-white/30 text-xs mb-1">Ruta del mensaje:</p>
                <div className="flex flex-wrap gap-1">
                  {route.length === 0 && <span className="text-red-300 text-xs">Sin ruta disponible</span>}
                  {route.map((id, i) => {
                    const node = NETWORK_NODES.find(n => n.id === id)!
                    return (
                      <span key={i} className="flex items-center gap-1">
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${node.color}22`, color: node.color }}>{node.label}</span>
                        {i < route.length - 1 && <span className="text-white/20 text-xs">→</span>}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
