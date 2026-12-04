import { useState, useEffect } from 'react'
import { ExternalLink } from './ExternalLink'
import { NAV_ITEMS } from '../data/navigation'
import { ProjectLogo } from './shared'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn()
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="rounded-lg bg-white px-2 py-1 shadow-sm">
            <ProjectLogo className="h-8 w-auto" />
          </span>
        </a>
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(n => (
            <a key={n.href} href={n.href} target={n.external ? '_blank' : undefined} rel={n.external ? 'noopener noreferrer' : undefined} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:bg-[#C62828] hover:text-white ${scrolled ? 'text-[#616161]' : 'text-white/80'}`}>{n.label}</a>
          ))}
          <ExternalLink className="ml-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap bg-[#C62828] text-white hover:bg-[#8E1A1A] transition-colors" />
        </div>
        <button className={`lg:hidden p-2 ${scrolled ? 'text-[#212121]' : 'text-white'}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" aria-expanded={menuOpen}>
          <div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current" />
        </button>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map(n => (
            <a key={n.href} href={n.href} target={n.external ? '_blank' : undefined} rel={n.external ? 'noopener noreferrer' : undefined} className="text-[#212121] text-sm font-medium py-1.5 hover:text-[#C62828] transition-colors" onClick={() => setMenuOpen(false)}>{n.label}</a>
          ))}
          <ExternalLink className="text-[#C62828] text-sm font-bold py-1.5" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </nav>
  )
}
