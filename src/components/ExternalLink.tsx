import { ENLACE_EXTERNO } from '../config'

export function ExternalLink({ className, onClick }: { className: string; onClick?: () => void }) {
  if (!ENLACE_EXTERNO.url) return null
  return (
    <a href={ENLACE_EXTERNO.url} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {ENLACE_EXTERNO.label} ↗
    </a>
  )
}
