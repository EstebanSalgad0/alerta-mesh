const PROJECT_PHOTOS = {
  territory: {
    src: "/project-photos/territorio-villa-alegre.webp",
    alt: "Panorámica de la zona rural de Villa Alegre, Región del Maule",
  },
  hardware: {
    src: "/project-photos/hardware-alerta-mesh.webp",
    alt: "Nodos y repetidores solares del prototipo de red Alerta-Mesh",
  },
  workshop: {
    src: "/project-photos/taller-bomberos.webp",
    alt: "Taller de co-diseño con voluntarios del Cuerpo de Bomberos de Villa Alegre y la comunidad local",
  },
  team: {
    src: "/project-photos/equipo-terreno.webp",
    alt: "Equipo interdisciplinario de Alerta-Mesh junto al Cuerpo de Bomberos de Villa Alegre en terreno",
  },
} as const

type PhotoName = keyof typeof PROJECT_PHOTOS

export function PhotoSlot({ name, className = "", loading = "lazy" }: {
  name: PhotoName
  className?: string
  loading?: "eager" | "lazy"
}) {
  const photo = PROJECT_PHOTOS[name]
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading={loading}
      decoding="async"
      className={className}
    />
  )
}
