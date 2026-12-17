# amana · Cocina costarricense contemporánea

Sitio gastronómico de Barrio Escalante, San José. Presenta un menú degustación de siete tiempos, una galería y un formulario para solicitar reservas.

[Abrir demo](https://amana-restaurant.vercel.app) · [Vista móvil](docs/preview/mobile.jpg)

![Vista de amana · Cocina costarricense contemporánea](docs/preview/desktop.jpg)

## Un menú para dos formas de navegar

[TastingMenu.tsx](src/sections/TastingMenu.tsx) usa un recorrido horizontal en escritorio. Carga GSAP y ScrollTrigger cuando la sección se acerca al área visible. En pantallas de menos de 900 píxeles o con movimiento reducido, omite esa animación. Los platos se mantienen en [menu.ts](src/data/menu.ts).

La composición del título se controla en [MixedHeadline.tsx](src/components/MixedHeadline.tsx). [Reserve.tsx](src/sections/Reserve.tsx) administra el envío a Web3Forms y anuncia el resultado al lector de pantalla.

**Tecnologías** · React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP y Lenis.

## Ilustración de portada

[HeroVisual.tsx](src/components/HeroVisual.tsx) combina capas SVG con transformaciones CSS para dar profundidad al plato. Los colores y la tipografía se definen en la [configuración de Tailwind](tailwind.config.js).

## Desarrollo local

Con Node.js 24 y npm, ejecutá estos comandos desde la raíz del repositorio.

```sh
npm ci
npm run dev
```

## Verificación

```sh
npm run lint
npm run build
npm run preview
```

## Licencia

Propiedad del cliente (Amana, SJO). Desarrollo por Nuvro Engineer.
