import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const connectionString = process.env.DATABASE_URL || ''
export const isLocalDb =
  !connectionString ||
  connectionString.includes('localhost') ||
  connectionString.includes('127.0.0.1') ||
  connectionString.includes('@db:')
const useSsl =
  process.env.DB_SSL === 'true' ||
  (!isLocalDb && process.env.DB_SSL !== 'false')

export const pool = new Pool({
  connectionString,
  ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  connectionTimeoutMillis: isLocalDb ? 2500 : 10000,
})

export const SEED_PRODUCTS = [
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
    badge: null,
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
    badge: null,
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
    badge: null,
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
    badge: null,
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
    badge: null,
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

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      cacao INTEGER NOT NULL,
      origin VARCHAR(255) NOT NULL,
      weight VARCHAR(50) NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      description TEXT NOT NULL,
      notes JSONB NOT NULL,
      image TEXT NOT NULL,
      badge VARCHAR(100)
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_number VARCHAR(50) UNIQUE NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      items JSONB NOT NULL,
      subtotal NUMERIC(10, 2) NOT NULL,
      shipping NUMERIC(10, 2) NOT NULL,
      total NUMERIC(10, 2) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS password_reset_codes (
      email VARCHAR(255) PRIMARY KEY,
      code_hash TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      expires_at TIMESTAMPTZ NOT NULL
    );
  `)

  for (const p of SEED_PRODUCTS) {
    await pool.query(
      `INSERT INTO products (id, name, category, cacao, origin, weight, price, description, notes, image, badge)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         category = EXCLUDED.category,
         cacao = EXCLUDED.cacao,
         origin = EXCLUDED.origin,
         weight = EXCLUDED.weight,
         price = EXCLUDED.price,
         description = EXCLUDED.description,
         notes = EXCLUDED.notes,
         image = EXCLUDED.image,
         badge = EXCLUDED.badge`,
      [
        p.id,
        p.name,
        p.category,
        p.cacao,
        p.origin,
        p.weight,
        p.price,
        p.description,
        JSON.stringify(p.notes),
        p.image,
        p.badge,
      ]
    )
  }
}
