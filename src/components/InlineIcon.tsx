import type { LucideIcon } from 'lucide-react'

// Ícono que acompaña un texto: toma su mismo tamaño y color
export function InlineIcon({ icon: Icon, className = 'mr-[0.4em]' }: { icon: LucideIcon; className?: string }) {
  return <Icon aria-hidden className={`inline-block size-[1.15em] shrink-0 align-[-0.2em] ${className}`} />
}
