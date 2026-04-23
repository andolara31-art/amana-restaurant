export const ingredients = [
  { name: 'Ayote', origin: 'Cartago · 1350 msnm', note: 'Variedad cuello-de-cisne' },
  { name: 'Frijol de palo', origin: 'Guanacaste · temporada corta', note: 'Cosecha de mayo' },
  { name: 'Pejibaye', origin: 'Tucurrique · 980 msnm', note: 'Cocido al rescoldo' },
  { name: 'Marañón', origin: 'Bagaces · marañón verde', note: 'Fruto + semilla' },
  { name: 'Uchuva', origin: 'Poás · 2100 msnm', note: 'Fermentada 14 días' },
  { name: 'Naranjilla', origin: 'Turrialba · suelo volcánico', note: 'Variedad lulo' },
  { name: 'Rocoto', origin: 'Zarcero · cultivo familiar', note: 'Rojo y manzano' },
  { name: 'Culantro coyote', origin: 'silvestre · Caribe Sur', note: 'Hoja larga aromática' },
]

export const press = [
  { name: 'San Pellegrino', detail: 'Finalist · Latam 2024' },
  { name: 'The World’s 50 Best', detail: 'Discovery · 2025' },
  { name: 'La Nación', detail: '“El plato del año”' },
  { name: 'Condé Nast Traveler', detail: 'Nuevo San José' },
  { name: 'Eater', detail: 'Restaurants to watch' },
  { name: 'Apertura Magazine', detail: 'Chefs del futuro' },
]

export const pressStats = [
  { figure: '28', label: 'Asientos por servicio' },
  { figure: '7', label: 'Tiempos del degustación' },
  { figure: '41', label: 'Productores locales' },
  { figure: '4.9', label: 'Tripadvisor · 312 reseñas' },
]

export const testimonials = [
  {
    quote:
      'Una narrativa gastronómica con disciplina y alma. Kenneth cocina raíces sin folklore: lo hace con honestidad técnica.',
    author: 'Laura Rivera',
    role: 'Crítica gastronómica · La Nación',
  },
  {
    quote:
      'El mejor menú degustación en Centroamérica este año. Cada tiempo cuenta algo sobre este país que no habíamos escuchado.',
    author: 'Daniel Ortega',
    role: 'Editor · 50 Best Discovery',
  },
  {
    quote:
      'Comer en Amana es sentarse en la mesa del campo costarricense, pero con la precisión de un atelier parisino.',
    author: 'Mariana Foglia',
    role: 'Condé Nast Traveler Latam',
  },
]

export const galleryTiles = [
  { id: 1, kind: 'plate', accent: '#C85A3D', span: 'tall' },
  { id: 2, kind: 'texture', accent: '#1F3A2E', span: 'square' },
  { id: 3, kind: 'pour', accent: '#B8955E', span: 'wide' },
  { id: 4, kind: 'hand', accent: '#0A0A0A', span: 'tall' },
  { id: 5, kind: 'herb', accent: '#1F3A2E', span: 'square' },
  { id: 6, kind: 'stone', accent: '#8A8579', span: 'wide' },
  { id: 7, kind: 'flame', accent: '#C85A3D', span: 'square' },
  { id: 8, kind: 'citrus', accent: '#B8955E', span: 'tall' },
  { id: 9, kind: 'linen', accent: '#EFEBE1', span: 'square' },
] as const

export const faqs = [
  {
    q: '¿Cuánto dura el menú degustación?',
    a: 'Aproximadamente 2 h 15 min. Recomendamos llegar 10 minutos antes de su hora reservada.',
  },
  {
    q: '¿Puedo adaptar el menú por restricciones alimentarias?',
    a: 'Sí. Adaptamos el menú para vegetarianos, veganos y alergias. Indíquelo al reservar con 48 h de antelación.',
  },
  {
    q: '¿Tienen maridaje de vinos o sin alcohol?',
    a: 'Ambos. El maridaje de autor (5 copas) tiene un coste adicional. El sin alcohol usa fermentos y caldos de autor.',
  },
  {
    q: '¿Cuál es la política de cancelación?',
    a: 'Cancelaciones hasta 48 h antes sin cargo. Después se cobra el 50% del menú por persona.',
  },
]
