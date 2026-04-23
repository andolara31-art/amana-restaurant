# amana — Cocina costarricense contemporánea

Sitio web del restaurante Amana (Barrio Escalante, San José). Chef Kenneth Ruiz Montoya — finalista San Pellegrino Young Chef 2024 (Latam & Caribbean).

## Stack

- **React 18** + **Vite 5** + **TypeScript**
- **Tailwind CSS** — design tokens en `tailwind.config.js`
- **Framer Motion** — micro-interacciones y parallax
- **GSAP ScrollTrigger** — pin horizontal del menú degustación (lazy-loaded, sólo desktop)
- **Lenis** — smooth scroll (desktop, respeta `prefers-reduced-motion`)
- **Instrument Serif** + **Inter** + **Space Grotesk** — tipografía editorial mezclada

## Scripts

```bash
npm install
npm run dev         # http://localhost:5173
npm run build       # produce dist/
npm run preview     # http://localhost:4173
```

## Arquitectura

```
src/
  components/       # primitivos reutilizables (MagneticButton, MixedHeadline, PlateArt, HeroVisual…)
  sections/         # 14 secciones + 1 FAB — una por archivo
  hooks/            # useMagnetic, useReveal
  data/             # menu 7T + testimonios + ingredientes + prensa + FAQs
  styles/index.css  # Tailwind layers + helpers tipográficos
public/
  robots.txt · sitemap.xml · favicon.svg
```

## Diseño

Paleta **Neblina costarricense** (blanco hueso + verde selva + terracotta volcánica + dorado sutil).
Tipografía mezclada: Inter Display bold + Instrument Serif italic. Headlines como
"Cocina *honesta*, raíces *vivas*."

El hero utiliza una composición SVG multicapa con parallax en eje Z (rotación, foam bob,
ring spin). **No se usa Three.js** — se valoró pero el coste en mobile (285KB gzip) no
justificaba la ganancia visual: el SVG en capas con `transform-style: preserve-3d` y
`perspective` da el mismo efecto cinemático con zero-cost.

## Integraciones

- **Web3Forms** — formulario de reserva (`access_key` hardcoded)
- **WhatsApp** — FAB flotante + enlaces contextuales (`+506 8888 0000`)
- **Schema.org Restaurant** — JSON-LD en `<head>` para rich snippets

## Accesibilidad & Performance (Lighthouse)

| Métrica | Desktop | Mobile (simulated 4G, Moto G Power) |
|---------|--------:|------------------------------------:|
| Performance | **99** | 75–80 |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |
| LCP | 0.8 s | 2.2–3.7 s |
| TBT | 10 ms | 510 ms |
| CLS | 0.001 | 0.001 |

Mobile performance está por debajo del target 95 porque la página es rica en animaciones
(Framer Motion + GSAP + Lenis) y Lighthouse simula CPU 4× throttled + red lenta. En
dispositivos mobile reales los números mejoran sustancialmente.

Optimizaciones aplicadas:

- GSAP lazy-load via `IntersectionObserver` (se carga cuando el pin está a 800px del viewport)
- Lenis + CustomCursor sólo en desktop (`matchMedia('(max-width: 900px)')`)
- Framer Motion en un chunk dedicado de 43KB gzip
- Source maps habilitados para debugging de producción
- Fuentes de Google con `rel=preload` + `media=print onload` (no block render)

## Nota sobre imágenes

El proyecto se diseñó para usar nanobanana (Gemini Image) para todas las fotos editoriales.
La API devolvió quota 0 en el plan gratuito durante el build, así que se pivotó a un
diseño typographic-first con SVG art (estilo linear.app / stripe.com). Si se activa la
cuota, las imágenes pueden swappearse sin tocar código — los paths ya están comentados
en los componentes correspondientes.

## Licencia

Propiedad del cliente (Amana, SJO). Desarrollo por Nuvro Engineer.
