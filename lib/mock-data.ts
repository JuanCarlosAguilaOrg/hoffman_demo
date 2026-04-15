export interface Product {
  id: string
  name: string
  category: string
  categorySlug: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  description: string
  benefits: string[]
  badge?: string
  stock: number
  relatedIds?: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  count: number
}

export const categories: Category[] = [
  { id: 'c1', slug: 'taladros', name: 'Taladros y Brocas', count: 24 },
  { id: 'c2', slug: 'soldadura', name: 'Soldadura', count: 18 },
  { id: 'c3', slug: 'medicion', name: 'Medición y Nivel', count: 31 },
  { id: 'c4', slug: 'corte', name: 'Herramientas de Corte', count: 22 },
  { id: 'c5', slug: 'fijacion', name: 'Fijación y Sujeción', count: 17 },
  { id: 'c6', slug: 'seguridad', name: 'Seguridad Industrial', count: 29 },
]

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Taladro Percutor 800W Profesional',
    category: 'Taladros y Brocas',
    categorySlug: 'taladros',
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    reviewCount: 342,
    description: 'Taladro percutor de alto rendimiento ideal para trabajos industriales en concreto, metal y madera.',
    benefits: [
      'Motor 800W de alto rendimiento',
      'Velocidad variable 0–3000 RPM',
      'Mandril de 13mm sin llave',
      'Incluye maletín y 10 brocas',
      'Garantía 2 años',
    ],
    badge: 'Más vendido',
    stock: 45,
    relatedIds: ['p2', 'p3', 'p7'],
  },
  {
    id: 'p2',
    name: 'Set de Brocas HSS 25 piezas',
    category: 'Taladros y Brocas',
    categorySlug: 'taladros',
    price: 349,
    rating: 4.6,
    reviewCount: 215,
    description: 'Juego completo de brocas HSS para metal, madera y plástico. Fabricadas en acero de alta velocidad.',
    benefits: [
      '25 brocas de 1 a 13mm',
      'Acero HSS M2 de alta velocidad',
      'Recubrimiento TiN para mayor dureza',
      'Estuche organizador incluido',
    ],
    stock: 120,
    relatedIds: ['p1', 'p3'],
  },
  {
    id: 'p3',
    name: 'Atornillador Inalámbrico 18V Li-Ion',
    category: 'Taladros y Brocas',
    categorySlug: 'taladros',
    price: 1850,
    originalPrice: 2100,
    rating: 4.9,
    reviewCount: 489,
    description: 'Atornillador inalámbrico de 18V con batería de litio de larga duración y cargador rápido.',
    benefits: [
      'Batería 18V 2Ah Li-Ion',
      'Par máximo 65 Nm',
      '21 posiciones de torque',
      'Cargador rápido 1 hora',
      'LED iluminación de trabajo',
    ],
    badge: 'Nuevo',
    stock: 33,
    relatedIds: ['p1', 'p2'],
  },
  {
    id: 'p4',
    name: 'Soldadora Inversora MIG 200A',
    category: 'Soldadura',
    categorySlug: 'soldadura',
    price: 4500,
    originalPrice: 5200,
    rating: 4.7,
    reviewCount: 178,
    description: 'Soldadora inversora MIG/MAG profesional con regulación electrónica y panel digital.',
    benefits: [
      'Corriente regulable 30–200A',
      'Panel digital de control',
      'Función MIG/MAG y MMA',
      'Enfriamiento forzado por ventilador',
      'Cable de masa 3m incluido',
    ],
    badge: 'Oferta',
    stock: 12,
    relatedIds: ['p5', 'p6'],
  },
  {
    id: 'p5',
    name: 'Careta de Soldadura Automática',
    category: 'Seguridad Industrial',
    categorySlug: 'seguridad',
    price: 750,
    rating: 4.5,
    reviewCount: 94,
    description: 'Careta de soldadura con oscurecimiento automático y tecnología de filtro solar.',
    benefits: [
      'Oscurecimiento DIN 9–13',
      'Tiempo de reacción 1/25000 s',
      'Sensor solar + batería',
      'Visor de alta definición',
    ],
    stock: 28,
    relatedIds: ['p4', 'p6'],
  },
  {
    id: 'p6',
    name: 'Electrodo de Soldadura E6013 5kg',
    category: 'Soldadura',
    categorySlug: 'soldadura',
    price: 280,
    rating: 4.4,
    reviewCount: 312,
    description: 'Electrodos de soldadura de rutilo para acero suave. Bolsa de 5 kg.',
    benefits: [
      'Diámetro 3.2mm',
      'Para acero al carbono',
      'Arco estable y escoria fácil',
      'Presentación 5 kg',
    ],
    stock: 200,
    relatedIds: ['p4', 'p5'],
  },
  {
    id: 'p7',
    name: 'Nivel Láser Autonivelante 360°',
    category: 'Medición y Nivel',
    categorySlug: 'medicion',
    price: 2200,
    originalPrice: 2800,
    rating: 4.9,
    reviewCount: 267,
    description: 'Nivel láser autonivelante de línea cruzada con proyección de 360° y alcance de 30m.',
    benefits: [
      'Líneas horizontal y vertical 360°',
      'Alcance 30m (60m con receptor)',
      'Precisión ±0.2mm/m',
      'IP54 resistente al polvo y agua',
      'Trípode incluido',
    ],
    badge: 'Más vendido',
    stock: 19,
    relatedIds: ['p8', 'p1'],
  },
  {
    id: 'p8',
    name: 'Cinta Métrica Profesional 10m',
    category: 'Medición y Nivel',
    categorySlug: 'medicion',
    price: 185,
    rating: 4.6,
    reviewCount: 543,
    description: 'Cinta métrica magnética de 10 metros con carcasa de goma antichoque.',
    benefits: [
      'Longitud 10m x 25mm',
      'Punta magnética',
      'Carcasa antichoque',
      'Freno automático',
    ],
    stock: 300,
    relatedIds: ['p7'],
  },
  {
    id: 'p9',
    name: 'Amoladora Angular 115mm 720W',
    category: 'Herramientas de Corte',
    categorySlug: 'corte',
    price: 890,
    rating: 4.7,
    reviewCount: 401,
    description: 'Amoladora angular de 115mm con motor 720W y protección antibloqueo.',
    benefits: [
      '720W de potencia',
      '11,000 RPM sin carga',
      'Disco 115mm incluido',
      'Protección térmica automática',
    ],
    badge: 'Oferta',
    stock: 56,
    relatedIds: ['p10', 'p4'],
  },
  {
    id: 'p10',
    name: 'Sierra Circular 185mm 1400W',
    category: 'Herramientas de Corte',
    categorySlug: 'corte',
    price: 1650,
    originalPrice: 1900,
    rating: 4.8,
    reviewCount: 223,
    description: 'Sierra circular portátil de 185mm con hoja carburo y guía láser integrada.',
    benefits: [
      'Motor 1400W potente',
      'Disco widia 24 dientes',
      'Guía láser de corte',
      'Profundidad 63mm a 90°',
      'Base de aluminio',
    ],
    stock: 24,
    relatedIds: ['p9', 'p4'],
  },
  {
    id: 'p11',
    name: 'Prensa G 200mm Industrial',
    category: 'Fijación y Sujeción',
    categorySlug: 'fijacion',
    price: 245,
    rating: 4.5,
    reviewCount: 167,
    description: 'Prensa G de 200mm con cuerpo fundido en hierro gris y tornillo de acero tratado.',
    benefits: [
      'Abertura máxima 200mm',
      'Cuerpo hierro fundido',
      'Tornillo endurecido',
      'Acabado anticorrosión',
    ],
    stock: 80,
    relatedIds: ['p12'],
  },
  {
    id: 'p12',
    name: 'Casco de Seguridad EN397',
    category: 'Seguridad Industrial',
    categorySlug: 'seguridad',
    price: 180,
    rating: 4.7,
    reviewCount: 289,
    description: 'Casco de seguridad certificado EN397 con suspensión de 6 puntos y armazón ventilado.',
    benefits: [
      'Certificación EN397',
      'Suspensión 6 puntos ajustable',
      'Ranuras para accesorios',
      'Polietileno de alta densidad',
    ],
    stock: 150,
    relatedIds: ['p5'],
  },
]

export const getFeaturedProducts = () => products.filter(p => p.badge === 'Más vendido').slice(0, 4)
export const getProductById = (id: string) => products.find(p => p.id === id)
export const getProductsByCategory = (slug: string) => products.filter(p => p.categorySlug === slug)

export const FREE_SHIPPING_THRESHOLD = 999
