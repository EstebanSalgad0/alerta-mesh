// ─── Shared ───────────────────────────────────────────────────────────────────
export const D = { fontDisplay: { fontFamily: 'var(--font-display)' } }

export function MeshIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="7" r="3" fill="#C62828" />
      <circle cx="5" cy="21" r="3" fill="#C62828" />
      <circle cx="23" cy="21" r="3" fill="#C62828" />
      <circle cx="14" cy="17" r="2.5" fill="#1565C0" />
      <line x1="14" y1="10" x2="14" y2="14.5" stroke="#C62828" strokeWidth="1.5" />
      <line x1="12" y1="15.5" x2="7" y2="19.5" stroke="#1565C0" strokeWidth="1.5" />
      <line x1="16" y1="15.5" x2="21" y2="19.5" stroke="#1565C0" strokeWidth="1.5" />
      <line x1="7" y1="21" x2="21" y2="21" stroke="#C62828" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  )
}

export function ProjectLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/alerta-mesh-logo.webp"
      alt="Alerta-Mesh, Universidad Autónoma de Chile"
      className={`block object-contain ${className}`}
    />
  )
}
