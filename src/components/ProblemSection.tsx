import { Zap, Signal, WifiOff, TriangleAlert } from 'lucide-react'
import { InlineIcon } from './InlineIcon'
import { useState } from 'react'
import { D } from './shared'

// ─── El Problema ─────────────────────────────────────────────────────────────
export function ProblemSection() {
  const [scenario, setScenario] = useState<'normal' | 'disaster'>('normal')
  const [animating, setAnimating] = useState(false)

  const trigger = () => {
    if (animating) return
    setAnimating(true)
    setScenario('disaster')
    setTimeout(() => setAnimating(false), 600)
  }
  const reset = () => { setScenario('normal') }

  // Traditional network nodes
  const trad = { tower: { x: 200, y: 100 }, users: [{ x: 80, y: 230 }, { x: 145, y: 255 }, { x: 210, y: 265 }, { x: 275, y: 255 }, { x: 330, y: 230 }] }
  // Mesh network nodes
  const mesh = [
    { x: 100, y: 90, label: 'A' }, { x: 200, y: 70, label: 'B' }, { x: 300, y: 90, label: 'C' },
    { x: 70, y: 180, label: 'D' }, { x: 170, y: 190, label: 'E' }, { x: 265, y: 180, label: 'F' }, { x: 340, y: 170, label: 'G' },
    { x: 130, y: 270, label: 'H' }, { x: 230, y: 280, label: 'I' }, { x: 310, y: 265, label: 'J' },
  ]
  const meshEdges = [[0,1],[1,2],[0,3],[1,4],[2,5],[2,6],[3,4],[4,5],[5,6],[3,7],[4,8],[5,9],[7,8],[8,9]]
  // One node failed
  const failedNode = 4

  return (
    <section id="problema" className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-3xl">
          <span className="text-[#C62828] text-xs font-bold tracking-widest uppercase">Problema y solución</span>
          <h2 style={D.fontDisplay} className="text-[#212121] font-bold text-4xl lg:text-5xl mt-2 leading-tight">
            Cuando cae la energía, también cae la coordinación
          </h2>
          <p className="text-[#616161] mt-5 text-base leading-relaxed">
            En las zonas rurales del Maule, la telefonía móvil e internet dependen de antenas centralizadas. Durante un corte prolongado, sus baterías se agotan y se produce un apagón comunicacional: las alertas no llegan, Bomberos pierde coordinación y las comunidades quedan aisladas cuando más necesitan organizarse.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-6 mb-16">
          <article className="rounded-3xl bg-[#212121] p-7 lg:p-9 text-white">
            <p className="text-[#EF5350] text-xs font-bold uppercase tracking-widest mb-5">Diagnóstico territorial</p>
            <div className="grid sm:grid-cols-3 gap-4 mb-7">
              {[
                ['1.698', 'viviendas destruidas en el evento hidrometeorológico citado en las bases'],
                ['19', 'puentes cortados, aumentando el aislamiento territorial'],
                ['17.919', 'habitantes de Villa Alegre expuestos a una conectividad rural frágil'],
              ].map(([value, label]) => (
                <div key={value} className="border-l-2 border-[#C62828] pl-4">
                  <p style={D.fontDisplay} className="text-3xl font-extrabold">{value}</p>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">{label}</p>
                </div>
              ))}
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              La Tercera Compañía de Bomberos de Putagán depende de telefonía móvil y herramientas como WhatsApp para coordinar despachos. Si la infraestructura central falla, se debilita toda la cadena local de respuesta y aumenta el riesgo tanto para la comunidad como para quienes acuden a socorrerla.
            </p>
            <p className="text-white/40 text-[11px] mt-5 leading-relaxed">
              Síntesis basada en el diagnóstico territorial y antecedentes citados en las bases concursables del proyecto.
            </p>
          </article>

          <article className="rounded-3xl bg-white border border-[#1565C0]/20 p-7 lg:p-9">
            <p className="text-[#1565C0] text-xs font-bold uppercase tracking-widest mb-3">La respuesta de Alerta-Mesh</p>
            <h3 style={D.fontDisplay} className="text-[#212121] text-2xl font-bold mb-6">Una red autónoma, local y comprensible</h3>
            <ol className="space-y-5">
              {[
                ['01', 'Comunicación off-grid', 'Radio LoRa y protocolo MeshCore permiten intercambiar alertas sin internet ni red móvil.'],
                ['02', 'Infraestructura resiliente', 'Nodos portátiles, repetidores solares y un Room Server mantienen la red operativa y guardan mensajes pendientes.'],
                ['03', 'Rutas alternativas', 'Si un nodo intermedio deja de funcionar, la malla busca otro recorrido disponible en vez de depender de una sola antena.'],
                ['04', 'Diseño con el territorio', 'La aplicación se co-diseña con Bomberos y la comunidad para traducir la tecnología en flujos simples de alerta y despacho.'],
              ].map(([number, title, text]) => (
                <li key={number} className="flex gap-4">
                  <span className="w-9 h-9 rounded-full bg-[#E3F2FD] text-[#1565C0] grid place-items-center text-xs font-bold shrink-0">{number}</span>
                  <div>
                    <h4 style={D.fontDisplay} className="font-bold text-[#212121] text-sm">{title}</h4>
                    <p className="text-[#616161] text-xs leading-relaxed mt-1">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>

        <div className="mb-8 max-w-2xl">
          <span className="text-[#C62828] text-xs font-bold tracking-widest uppercase">Comparación interactiva</span>
          <h3 style={D.fontDisplay} className="text-[#212121] font-bold text-3xl mt-2">Comprueba la diferencia ante una falla</h3>
          <p className="text-[#616161] mt-3 text-sm leading-relaxed">Activa el desastre para comparar una infraestructura centralizada con una red que conserva rutas alternativas.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Traditional */}
          <div className={`bg-white rounded-3xl p-6 border-2 transition-all duration-500 ${scenario === 'disaster' ? 'border-[#C62828]' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span style={D.fontDisplay} className="font-bold text-[#212121] text-base">Red Tradicional</span>
                <p className="text-xs text-[#616161] mt-0.5">Centralizada · Un punto de fallo</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${scenario === 'disaster' ? 'bg-red-100 text-[#C62828]' : 'bg-green-100 text-green-700'}`}>
                {scenario === 'disaster' ? '✗ Sin señal' : '✓ Activa'}
              </span>
            </div>
            <svg viewBox="0 0 400 320" className="w-full" aria-label="Red centralizada">
              {/* Signal waves or dead */}
              {scenario === 'normal' && [30, 50, 70].map(r => (
                <circle key={r} cx={trad.tower.x} cy={trad.tower.y} r={r} fill="none" stroke="#4CAF50" strokeWidth="1" opacity={0.6 - r / 120} />
              ))}
              {/* Tower */}
              <rect x="193" y="55" width="14" height="55" rx="3" fill={scenario === 'disaster' ? '#9E9E9E' : '#C62828'} />
              <polygon points="200,30 188,58 212,58" fill={scenario === 'disaster' ? '#9E9E9E' : '#C62828'} />
              {scenario === 'disaster' && (
                <>
                  <Zap x={190} y={6} size={20} color="#C62828" aria-hidden />
                  <rect x="185" y="25" width="30" height="40" rx="4" fill="#C62828" opacity="0.1" />
                </>
              )}
              <text x="200" y="130" textAnchor="middle" fontSize="9" fill={scenario === 'disaster' ? '#C62828' : '#616161'} fontFamily="'Outfit',sans-serif" fontWeight="600">
                {scenario === 'disaster' ? 'ANTENA CAÍDA' : 'ANTENA CENTRAL'}
              </text>
              {/* Lines to users */}
              {trad.users.map((u, i) => (
                <line key={i} x1={trad.tower.x} y1={trad.tower.y + 55} x2={u.x} y2={u.y}
                  stroke={scenario === 'disaster' ? '#EF535044' : '#4CAF50'}
                  strokeWidth="1.5" strokeDasharray={scenario === 'disaster' ? '4 3' : '0'} />
              ))}
              {/* User phones */}
              {trad.users.map((u, i) => (
                <g key={i}>
                  <rect x={u.x - 10} y={u.y - 8} width="20" height="30" rx="3" fill={scenario === 'disaster' ? '#EEE' : '#E3F2FD'} stroke={scenario === 'disaster' ? '#9E9E9E' : '#1565C0'} strokeWidth="1.5" />
                  {scenario === 'disaster'
                    ? <WifiOff x={u.x - 6} y={u.y + 1} size={12} color="#757575" aria-hidden />
                    : <Signal x={u.x - 6} y={u.y + 1} size={12} color="#1565C0" aria-hidden />}
                  {scenario === 'disaster' && <text x={u.x} y={u.y + 36} textAnchor="middle" fontSize="7" fill="#C62828" fontFamily="'Outfit',sans-serif">sin señal</text>}
                </g>
              ))}
            </svg>
            {scenario === 'disaster' && (
              <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-100 text-xs text-[#C62828] font-medium">
                <InlineIcon icon={TriangleAlert} />La antena central falló. Los 5 usuarios quedan completamente incomunicados.
              </div>
            )}
          </div>

          {/* Mesh */}
          <div className={`bg-white rounded-3xl p-6 border-2 transition-all duration-500 ${scenario === 'disaster' ? 'border-green-400' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span style={D.fontDisplay} className="font-bold text-[#212121] text-base">Red Alerta-Mesh</span>
                <p className="text-xs text-[#616161] mt-0.5">Descentralizada · Sin punto de fallo único</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${scenario === 'disaster' ? 'bg-green-100 text-green-700' : 'bg-green-100 text-green-700'}`}>
                ✓ Activa
              </span>
            </div>
            <svg viewBox="0 0 400 320" className="w-full" aria-label="Red mesh">
              {meshEdges.map(([a, b], i) => {
                const aFailed = scenario === 'disaster' && (a === failedNode || b === failedNode)
                const na = mesh[a], nb = mesh[b]
                return (
                  <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                    stroke={aFailed ? '#EEE' : '#1565C0'}
                    strokeWidth={aFailed ? 1 : 1.8}
                    strokeDasharray={aFailed ? '4 3' : '0'}
                    opacity={aFailed ? 0.3 : 0.5}
                    style={{ transition: 'all 0.5s' }}
                  />
                )
              })}
              {/* Alternative path highlight */}
              {scenario === 'disaster' && [[0, 3], [3, 7], [7, 8]].map(([a, b], i) => {
                const na = mesh[a], nb = mesh[b]
                return <line key={`alt-${i}`} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#C62828" strokeWidth="3" opacity="0.8" style={{ animation: 'travel 1.5s ease-in-out infinite', animationDelay: `${i * 0.3}s` }} />
              })}
              {mesh.map((n, i) => {
                const failed = scenario === 'disaster' && i === failedNode
                return (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r="13" fill={failed ? '#EEE' : '#1565C0'} stroke={failed ? '#9E9E9E' : '#1565C0'} strokeWidth="2" style={{ transition: 'all 0.5s' }} />
                    <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="11" fill={failed ? '#9E9E9E' : 'white'} fontFamily="'Outfit',sans-serif" fontWeight="700">{failed ? '✗' : n.label}</text>
                  </g>
                )
              })}
              {scenario === 'disaster' && (
                <>
                  <text x={mesh[failedNode].x} y={mesh[failedNode].y + 28} textAnchor="middle" fontSize="8" fill="#9E9E9E" fontFamily="'Outfit',sans-serif">nodo caído</text>
                  <text x="200" y="314" textAnchor="middle" fontSize="9" fill="#C62828" fontFamily="'Outfit',sans-serif" fontWeight="700">↑ Ruta alternativa activa</text>
                </>
              )}
            </svg>
            {scenario === 'disaster' && (
              <div className="mt-3 p-3 rounded-xl bg-green-50 border border-green-100 text-xs text-green-700 font-medium">
                ✓ El nodo E falló pero la red encontró rutas alternativas. La comunicación continúa.
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          <button onClick={trigger} disabled={scenario === 'disaster' || animating}
            className={`px-8 py-3 rounded-full font-semibold text-sm transition-all ${scenario === 'disaster' ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#C62828] text-white hover:bg-[#8E1A1A]'}`}
            style={D.fontDisplay}>
            <InlineIcon icon={Zap} />Simular Desastre
          </button>
          <button onClick={reset} disabled={scenario === 'normal'}
            className={`px-8 py-3 rounded-full font-semibold text-sm border-2 transition-all ${scenario === 'normal' ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-[#1565C0] text-[#1565C0] hover:bg-[#E3F2FD]'}`}
            style={D.fontDisplay}>
            ↺ Restablecer
          </button>
        </div>
      </div>
    </section>
  )
}
