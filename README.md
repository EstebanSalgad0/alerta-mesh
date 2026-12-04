# Alerta-Mesh

Sitio web del proyecto Alerta-Mesh (Universidad Autónoma de Chile, Sede Talca). Hecho con React, Vite y Tailwind CSS.

## Ver la página en tu computador

Necesitas [Node.js](https://nodejs.org) 22.12 o superior y [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Cambios frecuentes

| Qué quieres cambiar | Archivo |
| --- | --- |
| Enlace a la otra web y texto del botón | `src/config.ts` |
| Textos de una sección | `src/components/` (un archivo por sección) |
| Demos de la app móvil | `src/components/app-mobile/` |
| Opciones del menú | `src/data/navigation.ts` |
| Fotos | `public/project-photos/` |
| Título, descripción y visibilidad en Google | `index.html` |

El botón del enlace externo aparece en el menú, la portada y el pie de página solo cuando `url` tiene una dirección.

## Publicar en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), elige **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente. Presiona **Deploy**.

Después, cada cambio que subas a GitHub se publica solo.

Para comprobar antes de subir que todo compila:

```bash
pnpm build
```
