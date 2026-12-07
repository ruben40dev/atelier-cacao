import crypto from 'node:crypto'
import { initDb, isLocalDb, pool, SEED_PRODUCTS } from './db'

export interface ProductRow {
  id: string
  name: string
  category: string
  cacao: number
  origin: string
  weight: string
  price: number
  description: string
  notes: string[]
  image: string
  badge?: string
}

export interface OrderItemPayload {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface StoredUser {
  id: number
  name: string
  email: string
  password_hash: string
}

export interface StoredOrder {
  id: number
  orderNumber: string
  items: OrderItemPayload[]
  subtotal: number
  shipping: number
  total: number
  createdAt: string
}

export interface ResetCodeRecord {
  codeHash: string
  attempts: number
  expiresAt: Date
}

export interface DataStore {
  mode: 'postgres' | 'memory'
  isReady(): Promise<boolean>
  listProducts(): Promise<ProductRow[]>
  findProductsByIds(
    ids: string[]
  ): Promise<Array<{ id: string; name: string; price: number; image: string }>>
  findUserByEmail(email: string): Promise<StoredUser | null>
  findUserById(
    id: number
  ): Promise<{ id: number; name: string; email: string } | null>
  createUser(
    name: string,
    email: string,
    passwordHash: string
  ): Promise<{ id: number; name: string; email: string }>
  updateUserPassword(email: string, passwordHash: string): Promise<void>
  saveResetCode(email: string, codeHash: string, expiresAt: Date): Promise<void>
  getResetCode(email: string): Promise<ResetCodeRecord | null>
  incrementResetAttempts(email: string): Promise<void>
  deleteResetCode(email: string): Promise<void>
  createOrder(params: {
    userId: number
    items: OrderItemPayload[]
    subtotal: number
    shipping: number
    total: number
  }): Promise<StoredOrder>
  listOrdersByUser(userId: number): Promise<StoredOrder[]>
}

function generateOrderNumber(): string {
  return `AC-${crypto.randomInt(100000, 1000000)}`
}

class PgDataStore implements DataStore {
  mode = 'postgres' as const

  async isReady() {
    await pool.query('SELECT 1')
    return true
  }

  async listProducts(): Promise<ProductRow[]> {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY id ASC')
    return rows.map((row) => ({
      ...row,
      price: Number(row.price),
      badge: row.badge || undefined,
    }))
  }

  async findProductsByIds(ids: string[]) {
    const { rows } = await pool.query(
      'SELECT id, name, price, image FROM products WHERE id = ANY($1::varchar[])',
      [ids]
    )
    return rows.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      price: Number(row.price),
      image: String(row.image),
    }))
  }

  async findUserByEmail(email: string): Promise<StoredUser | null> {
    const { rows } = await pool.query(
      'SELECT id, name, email, password_hash FROM users WHERE email = $1',
      [email]
    )
    return rows[0] ?? null
  }

  async findUserById(id: number) {
    const { rows } = await pool.query(
      'SELECT id, name, email FROM users WHERE id = $1',
      [id]
    )
    return rows[0] ?? null
  }

  async createUser(name: string, email: string, passwordHash: string) {
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, passwordHash]
    )
    return rows[0]
  }

  async updateUserPassword(email: string, passwordHash: string) {
    await pool.query('UPDATE users SET password_hash = $1 WHERE email = $2', [
      passwordHash,
      email,
    ])
  }

  async saveResetCode(email: string, codeHash: string, expiresAt: Date) {
    await pool.query(
      `INSERT INTO password_reset_codes (email, code_hash, attempts, expires_at)
       VALUES ($1, $2, 0, $3)
       ON CONFLICT (email) DO UPDATE SET
         code_hash = EXCLUDED.code_hash,
         attempts = 0,
         expires_at = EXCLUDED.expires_at`,
      [email, codeHash, expiresAt]
    )
  }

  async getResetCode(email: string): Promise<ResetCodeRecord | null> {
    const { rows } = await pool.query(
      'SELECT code_hash, attempts, expires_at FROM password_reset_codes WHERE email = $1',
      [email]
    )
    if (rows.length === 0) return null
    return {
      codeHash: String(rows[0].code_hash),
      attempts: Number(rows[0].attempts),
      expiresAt: new Date(rows[0].expires_at),
    }
  }

  async incrementResetAttempts(email: string) {
    await pool.query(
      'UPDATE password_reset_codes SET attempts = attempts + 1 WHERE email = $1',
      [email]
    )
  }

  async deleteResetCode(email: string) {
    await pool.query('DELETE FROM password_reset_codes WHERE email = $1', [email])
  }

  async createOrder(params: {
    userId: number
    items: OrderItemPayload[]
    subtotal: number
    shipping: number
    total: number
  }): Promise<StoredOrder> {
    for (let attempt = 0; attempt < 3; attempt++) {
      const orderNumber = generateOrderNumber()
      try {
        const inserted = await pool.query(
          `INSERT INTO orders (order_number, user_id, items, subtotal, shipping, total)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING id, order_number, items, subtotal, shipping, total, created_at`,
          [
            orderNumber,
            params.userId,
            JSON.stringify(params.items),
            params.subtotal.toFixed(2),
            params.shipping.toFixed(2),
            params.total.toFixed(2),
          ]
        )
        const order = inserted.rows[0]
        return {
          id: Number(order.id),
          orderNumber: String(order.order_number),
          items: order.items as OrderItemPayload[],
          subtotal: Number(order.subtotal),
          shipping: Number(order.shipping),
          total: Number(order.total),
          createdAt: new Date(order.created_at).toISOString(),
        }
      } catch (err: unknown) {
        const pgErr = err as { code?: string }
        if (pgErr?.code !== '23505' || attempt === 2) {
          throw err
        }
      }
    }
    throw new Error('No se pudo generar el pedido')
  }

  async listOrdersByUser(userId: number): Promise<StoredOrder[]> {
    const { rows } = await pool.query(
      `SELECT id, order_number, items, subtotal, shipping, total, created_at
       FROM orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    )
    return rows.map((o) => ({
      id: Number(o.id),
      orderNumber: String(o.order_number),
      items: o.items as OrderItemPayload[],
      subtotal: Number(o.subtotal),
      shipping: Number(o.shipping),
      total: Number(o.total),
      createdAt: new Date(o.created_at).toISOString(),
    }))
  }
}

class MemoryDataStore implements DataStore {
  mode = 'memory' as const
  private products: ProductRow[] = SEED_PRODUCTS.map((p) => ({
    ...p,
    badge: p.badge || undefined,
  }))
  private users: StoredUser[] = []
  private resetCodes = new Map<string, ResetCodeRecord>()
  private orders: Array<StoredOrder & { userId: number }> = []
  private nextUserId = 1
  private nextOrderId = 1

  async isReady() {
    return true
  }

  async listProducts() {
    return this.products
  }

  async findProductsByIds(ids: string[]) {
    const set = new Set(ids)
    return this.products
      .filter((p) => set.has(p.id))
      .map(({ id, name, price, image }) => ({ id, name, price, image }))
  }

  async findUserByEmail(email: string) {
    return this.users.find((u) => u.email === email) ?? null
  }

  async findUserById(id: number) {
    const user = this.users.find((u) => u.id === id)
    return user ? { id: user.id, name: user.name, email: user.email } : null
  }

  async createUser(name: string, email: string, passwordHash: string) {
    const user: StoredUser = {
      id: this.nextUserId++,
      name,
      email,
      password_hash: passwordHash,
    }
    this.users.push(user)
    return { id: user.id, name: user.name, email: user.email }
  }

  async updateUserPassword(email: string, passwordHash: string) {
    const user = this.users.find((u) => u.email === email)
    if (user) user.password_hash = passwordHash
  }

  async saveResetCode(email: string, codeHash: string, expiresAt: Date) {
    this.resetCodes.set(email, { codeHash, attempts: 0, expiresAt })
  }

  async getResetCode(email: string) {
    return this.resetCodes.get(email) ?? null
  }

  async incrementResetAttempts(email: string) {
    const rec = this.resetCodes.get(email)
    if (rec) rec.attempts += 1
  }

  async deleteResetCode(email: string) {
    this.resetCodes.delete(email)
  }

  async createOrder(params: {
    userId: number
    items: OrderItemPayload[]
    subtotal: number
    shipping: number
    total: number
  }): Promise<StoredOrder> {
    let orderNumber = generateOrderNumber()
    while (this.orders.some((o) => o.orderNumber === orderNumber)) {
      orderNumber = generateOrderNumber()
    }
    const order: StoredOrder & { userId: number } = {
      id: this.nextOrderId++,
      userId: params.userId,
      orderNumber,
      items: params.items,
      subtotal: params.subtotal,
      shipping: params.shipping,
      total: params.total,
      createdAt: new Date().toISOString(),
    }
    this.orders.unshift(order)
    const { userId: _omit, ...publicOrder } = order
    void _omit
    return publicOrder
  }

  async listOrdersByUser(userId: number): Promise<StoredOrder[]> {
    return this.orders
      .filter((o) => o.userId === userId)
      .map(({ userId: _omit, ...rest }) => {
        void _omit
        return rest
      })
  }
}

export async function initDataStore(): Promise<DataStore> {
  try {
    await initDb()
    return new PgDataStore()
  } catch (err) {
    if (process.env.NODE_ENV !== 'production' && isLocalDb) {
      console.warn(
        '[dev] PostgreSQL local no disponible; usando almacén en memoria para vista previa local.'
      )
      return new MemoryDataStore()
    }
    throw err
  }
}
