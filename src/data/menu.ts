export type Course = {
  n: string
  name: string
  nameItalic?: string
  description: string
  ingredients: string[]
  accent: string
}

export const tastingMenu: Course[] = [
  {
    n: '01',
    name: 'Mordida',
    nameItalic: 'primera',
    description:
      'Galletas de maíz nixtamalizado con mantequilla de frijol de palo ahumado y gotas de uchuva fermentada.',
    ingredients: ['Maíz criollo', 'Frijol de palo', 'Uchuva'],
    accent: '#C85A3D',
  },
  {
    n: '02',
    name: 'Huerta',
    nameItalic: 'al amanecer',
    description:
      'Vegetales de la huerta de Cartago cocinados al rescoldo, hoja de mostaza, caldo claro de pejibaye y aceite de culantro coyote.',
    ingredients: ['Pejibaye', 'Mostaza', 'Culantro coyote'],
    accent: '#1F3A2E',
  },
  {
    n: '03',
    name: 'Río',
    nameItalic: 'y piedra',
    description:
      'Trucha del Volcán Irazú curada en sal marina, emulsión de marañón verde, rábano negro encurtido y eneldo silvestre.',
    ingredients: ['Trucha Irazú', 'Marañón', 'Rábano'],
    accent: '#B8955E',
  },
  {
    n: '04',
    name: 'Fuego',
    nameItalic: 'lento',
    description:
      'Costilla corta de res añejada 35 días, glaseada con miel de caña y rocoto, puré de ayote asado, hoja santa crocante.',
    ingredients: ['Res añejada', 'Rocoto', 'Ayote'],
    accent: '#C85A3D',
  },
  {
    n: '05',
    name: 'Respiro',
    description:
      'Sorbete de naranjilla con agua de palma africana, polvo de cacao criollo y sal de Guanacaste.',
    ingredients: ['Naranjilla', 'Cacao', 'Palma'],
    accent: '#8A8579',
  },
  {
    n: '06',
    name: 'Raíz',
    nameItalic: 'dulce',
    description:
      'Tubérculos andinos confitados en panela, espuma tibia de tiquizque, helado de leche de búfala ahumada.',
    ingredients: ['Tiquizque', 'Panela', 'Búfala'],
    accent: '#B8955E',
  },
  {
    n: '07',
    name: 'Despedida',
    description:
      'Petit fours con granos de café de Tarrazú de tueste lento, chocolate 72% del Sur, flor de sal de Puntarenas.',
    ingredients: ['Tarrazú', 'Chocolate', 'Flor de sal'],
    accent: '#0A0A0A',
  },
]
