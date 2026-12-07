import type { Product } from '../store/useStore'

const CATALOG_CACHE_KEY = 'atelier-cacao-catalog-cache-v1'

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'tab-01',
    name: 'Chocolate Negro 72% Origen Ecuador',
    category: 'Clásicos',
    cacao: 72,
    origin: 'Esmeraldas, Ecuador',
    weight: '100 g',
    price: 5.9,
    description:
      'Cacao Arriba Nacional tostado a baja temperatura para conservar su perfil floral y fundente.',
    notes: ['Jazmín', 'Cacao tostado', 'Final largo'],
    image: '/tabletas/tab-01.jpg',
    badge: 'Más vendida',
  },
  {
    id: 'tab-02',
    name: 'Chocolate con Leche 42% Madagascar',
    category: 'Clásicos',
    cacao: 42,
    origin: 'Valle de Sambirano',
    weight: '100 g',
    price: 5.5,
    description:
      'Textura aterciopelada con leche fresca de pastura y un equilibrio exacto entre dulzor y cacao.',
    notes: ['Caramelo', 'Vainilla', 'Leche fresca'],
    image: '/tabletas/tab-02.jpg',
  },
  {
    id: 'tab-03',
    name: 'Chocolate Negro 70% Avellana del Piamonte',
    category: 'Frutos secos',
    cacao: 70,
    origin: 'Perú & Piamonte',
    weight: '110 g',
    price: 6.9,
    description:
      'Avellanas enteras caramelizadas lentamente e incrustadas en una base intensa de cacao peruano.',
    notes: ['Avellana tostada', 'Praliné', 'Cacao intenso'],
    image: '/tabletas/tab-03.jpg',
    badge: 'Artesanal',
  },
  {
    id: 'tab-04',
    name: 'Chocolate con Leche 45% Pistacho y Sal Maldon',
    category: 'Frutos secos',
    cacao: 45,
    origin: 'República Dominicana',
    weight: '110 g',
    price: 7.2,
    description:
      'Pistachos verdes tostados al punto de sal en escamas sobre una tableta cremosa de chocolate con leche.',
    notes: ['Pistacho', 'Toque salino', 'Mantequilla'],
    image: '/tabletas/tab-04.jpg',
  },
  {
    id: 'tab-05',
    name: 'Chocolate Negro 68% Naranja Confitada',
    category: 'Fruta',
    cacao: 68,
    origin: 'Ghana',
    weight: '100 g',
    price: 6.4,
    description:
      'Tiras finas de naranja valenciana confitada de forma tradicional sobre chocolate negro aromático.',
    notes: ['Cítrico', 'Piel de naranja', 'Amargor suave'],
    image: '/tabletas/tab-05.jpg',
  },
  {
    id: 'tab-06',
    name: 'Chocolate Blanco 34% Frambuesa Liofilizada',
    category: 'Fruta',
    cacao: 34,
    origin: 'Colombia',
    weight: '100 g',
    price: 6.2,
    description:
      'Manteca de cacao pura sin aromas artificiales, contrastada con la acidez natural de la frambuesa.',
    notes: ['Frambuesa', 'Nata', 'Acidez fresca'],
    image: '/tabletas/tab-06.jpg',
  },
  {
    id: 'tab-07',
    name: 'Chocolate Negro 85% Sin Azúcares Añadidos',
    category: 'Sin azúcares añadidos',
    cacao: 85,
    origin: 'Venezuela',
    weight: '100 g',
    price: 6.6,
    description:
      'Endulzada suavemente con eritritol natural y pasta de cacao de finca única. Cero azúcares añadidos.',
    notes: ['Madera', 'Frutos rojos', 'Cacao puro'],
    image: '/tabletas/tab-07.jpg',
    badge: '0% Azúcar',
  },
  {
    id: 'tab-08',
    name: 'Chocolate con Leche 50% Almendra Sin Azúcares Añadidos',
    category: 'Sin azúcares añadidos',
    cacao: 50,
    origin: 'Costa de Marfil',
    weight: '100 g',
    price: 6.8,
    description:
      'Almendras Marcona tostadas en chocolate con alto porcentaje de cacao y sin azúcares añadidos.',
    notes: ['Almendra', 'Cacao suave', 'Cremoso'],
    image: '/tabletas/tab-08.jpg',
  },
  {
    id: 'tab-09',
    name: 'Chocolate Negro 75% Flor de Sal y Pimienta Rosa',
    category: 'Especialidades',
    cacao: 75,
    origin: 'Santo Tomé',
    weight: '100 g',
    price: 7.5,
    description:
      'Edición de autor con pimienta rosa ligeramente especiada y cristales de flor de sal atlántica.',
    notes: ['Especiado', 'Sal marina', 'Tierra húmeda'],
    image: '/tabletas/tab-09.jpg',
    badge: 'Edición Limitada',
  },
  {
    id: 'tab-10',
    name: 'Chocolate Negro 70% Aceite de Oliva y Romero',
    category: 'Especialidades',
    cacao: 70,
    origin: 'Andalucía & Perú',
    weight: '100 g',
    price: 7.9,
    description:
      'Homenaje mediterráneo con AOVE de cosecha temprana y un matiz sutil de romero fresco.',
    notes: ['AOVE', 'Herbal', 'Sedoso'],
    image: '/tabletas/tab-10.jpg',
    badge: 'Autor',
  },
]

export function loadInitialCatalog(): Product[] {
  try {
    const raw = localStorage.getItem(CATALOG_CACHE_KEY)
    if (!raw) return FALLBACK_PRODUCTS
    const parsed = JSON.parse(raw) as Product[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : FALLBACK_PRODUCTS
  } catch {
    return FALLBACK_PRODUCTS
  }
}

export function saveCatalogCache(products: Product[]): void {
  try {
    if (products.length > 0) {
      localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(products))
    }
  } catch {
    // Ignore storage quota errors
  }
}
