import { DEMO_SIMULADOR_URL } from '../config'

// `external: true` abre el enlace en una pestaña nueva
export const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#problema', label: 'El Problema' },
  { href: '#simulador', label: 'Simulador' },
  { href: DEMO_SIMULADOR_URL, label: 'Demo', external: true },
  { href: '#app-movil', label: 'App Móvil' },
  { href: '#infraestructura', label: 'Solución' },
  { href: '#cocreacion', label: 'Co-creación' },
  { href: '#desarrollo', label: 'Avances' },
  { href: '#contacto', label: 'Contacto' },
]
