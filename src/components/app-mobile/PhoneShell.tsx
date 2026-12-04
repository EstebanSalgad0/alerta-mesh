import type { ReactNode } from 'react'
import { D, MeshIcon } from '../shared'

/* ── tiny reusable phone shell ── */
export function PhoneShell({ children, accent = '#C62828', title = 'Alerta-Mesh', badge }: {
  children: ReactNode; accent?: string; title?: string; badge?: string
}) {
  return (
    <div className="relative flex-shrink-0" style={{ width: 200, height: 400 }}>
      {/* outer frame */}
      <div className="absolute inset-0 rounded-[32px] border-[3px] border-[#334155] bg-[#0F172A] shadow-2xl overflow-hidden flex flex-col">
        {/* status bar */}
        <div className="flex justify-between items-center px-4 pt-2.5 pb-1 flex-shrink-0" style={{ background: accent }}>
          <span className="text-[9px] font-bold text-white/80">9:41</span>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#0F172A] rounded-b-2xl" />
          <div className="flex gap-0.5 items-end">
            {[3,5,7,9].map(h => <div key={h} className="w-0.5 rounded-sm bg-white/70" style={{ height: h }} />)}
          </div>
        </div>
        {/* app header */}
        <div className="flex items-center gap-1.5 px-3 py-2 flex-shrink-0" style={{ background: accent }}>
          <MeshIcon size={14} />
          <span className="text-white font-bold text-[10px] flex-1" style={D.fontDisplay}>{title}</span>
          {badge && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-white/20 text-white">{badge}</span>}
        </div>
        {/* content */}
        <div className="flex-1 overflow-hidden bg-[#111827] flex flex-col">
          {children}
        </div>
        {/* home indicator */}
        <div className="h-5 bg-[#0F172A] flex items-center justify-center flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  )
}
