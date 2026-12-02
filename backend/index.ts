import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { pool, initDb } from './db'
import { sendWelcomeEmail, sendOrderEmail, sendResetCodeEmail } from './mailer'

dotenv.config()

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean)

const app = express()
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin.replace(/\/+$/, ''))
      ) {
        return callback(null, true)
      }
      return callback(new Error('Origen no permitido por CORS'))
    },
  })
)
app.use(express.json())

const PORT = Number(process.env.PORT) || 3001
const JWT_SECRET = process.env.JWT_SECRET || 'atelier_cacao_dev_secret'
if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  console.warn('AVISO: JWT_SECRET no está definido en producción; usando clave por defecto.')
}
const FREE_SHIPPING_THRESHOLD = 35

interface AuthRequest extends Request {
  userId?: number
}

const resetCodes = new Map<string, { code: string; expiresAt: number }>()

function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Debes iniciar sesión para continuar' })
  }

  try {
    const token = header.slice(7)
    const payload = jwt.verify(token, JWT_SECRET) as { userId: number }
    req.userId = payload.userId
    next()
  } catch {
    return res.status(401).json({ error: 'Sesión expirada, inicia sesión de nuevo' })
  }
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ ok: true })
  } catch {
    res.status(500).json({ ok: false })
  }
})

app.get('/api/products', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY id ASC')
    const products = rows.map((row) => ({
      ...row,
      price: Number(row.price),
      badge: row.badge || undefined,
    }))
    res.json(products)
  } catch {
    res.status(500).json({ error: 'Error al cargar el catálogo' })
  }
})

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body.name || '').trim()
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!name || !email || password.length < 6) {
    return res.status(400).json({ error: 'Completa todos los campos (contraseña mín. 6 caracteres)' })
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email])
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Ya existe una cuenta con este correo' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, passwordHash]
    )

    const user = rows[0]
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

    sendWelcomeEmail(user.name, user.email).catch((err) =>
      console.error('Error enviando correo de registro:', err)
    )

    res.status(201).json({ user, token })
  } catch {
    res.status(500).json({ error: 'No se pudo crear la cuenta' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!email || !password) {
    return res.status(400).json({ error: 'Introduce tu correo y contraseña' })
  }

  try {
    const { rows } = await pool.query(
      'SELECT id, name, email, password_hash FROM users WHERE email = $1',
      [email]
    )
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    const valid = await bcrypt.compare(password, rows[0].password_hash)
    if (!valid) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    const user = { id: rows[0].id, name: rows[0].name, email: rows[0].email }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ user, token })
  } catch {
    res.status(500).json({ error: 'Error al iniciar sesión' })
  }
})

app.post('/api/auth/forgot-password', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  if (!email) {
    return res.status(400).json({ error: 'Introduce un correo válido' })
  }

  try {
    const { rows } = await pool.query('SELECT id FROM users WHERE email = $1', [email])
    if (rows.length === 0) {
      return res.status(404).json({ error: 'No existe ninguna cuenta con ese correo' })
    }

    const code = String(Math.floor(100000 + Math.random() * 900000))
    resetCodes.set(email, { code, expiresAt: Date.now() + 10 * 60 * 1000 })

    const emailSent = await sendResetCodeEmail(email, code).catch(() => false)
    res.json({ ok: true, emailSent, demoCode: emailSent ? undefined : code })
  } catch {
    res.status(500).json({ error: 'No se pudo iniciar la recuperación' })
  }
})

app.post('/api/auth/reset-password', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const code = String(req.body.code || '').trim()
  const newPassword = String(req.body.newPassword || '')

  if (newPassword.length < 6) {
    return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' })
  }

  const record = resetCodes.get(email)
  if (!record || record.code !== code || Date.now() > record.expiresAt) {
    return res.status(400).json({ error: 'Código inválido o caducado' })
  }

  try {
    const passwordHash = await bcrypt.hash(newPassword, 10)
    await pool.query('UPDATE users SET password_hash = $1 WHERE email = $2', [passwordHash, email])
    resetCodes.delete(email)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'No se pudo actualizar la contraseña' })
  }
})

app.post('/api/orders', authenticate, async (req: AuthRequest, res) => {
  const incomingItems = req.body.items as Array<{ productId: string; quantity: number }>
  if (!Array.isArray(incomingItems) || incomingItems.length === 0) {
    return res.status(400).json({ error: 'El carrito está vacío' })
  }

  try {
    const ids = incomingItems.map((i) => i.productId)
    const { rows } = await pool.query(
      'SELECT id, name, price, image FROM products WHERE id = ANY($1::varchar[])',
      [ids]
    )

    const productMap = new Map(rows.map((p) => [p.id, p]))
    const verifiedItems = []
    let subtotal = 0

    for (const item of incomingItems) {
      const product = productMap.get(item.productId)
      const qty = Math.max(1, Math.floor(Number(item.quantity) || 1))
      if (!product) continue
      const price = Number(product.price)
      subtotal += price * qty
      verifiedItems.push({
        id: product.id,
        name: product.name,
        price,
        image: product.image,
        quantity: qty,
      })
    }

    if (verifiedItems.length === 0) {
      return res.status(400).json({ error: 'Productos no válidos' })
    }

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.5
    const total = Number((subtotal + shipping).toFixed(2))
    const orderNumber = `AC-${Math.floor(100000 + Math.random() * 900000)}`

    const inserted = await pool.query(
      `INSERT INTO orders (order_number, user_id, items, subtotal, shipping, total)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, order_number, items, subtotal, shipping, total, created_at`,
      [orderNumber, req.userId, JSON.stringify(verifiedItems), subtotal.toFixed(2), shipping.toFixed(2), total.toFixed(2)]
    )

    const userRes = await pool.query('SELECT name, email FROM users WHERE id = $1', [req.userId])
    if (userRes.rows.length > 0) {
      sendOrderEmail({
        name: userRes.rows[0].name,
        email: userRes.rows[0].email,
        orderNumber,
        items: verifiedItems,
        subtotal,
        shipping,
        total,
      }).catch((err) => console.error('Error enviando correo de pedido:', err))
    }

    const order = inserted.rows[0]
    res.status(201).json({
      id: order.id,
      orderNumber: order.order_number,
      items: order.items,
      subtotal: Number(order.subtotal),
      shipping: Number(order.shipping),
      total: Number(order.total),
      createdAt: order.created_at,
    })
  } catch {
    res.status(500).json({ error: 'Error al registrar el pedido' })
  }
})

app.get('/api/orders', authenticate, async (req: AuthRequest, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, order_number, items, subtotal, shipping, total, created_at
       FROM orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.userId]
    )

    const orders = rows.map((o) => ({
      id: o.id,
      orderNumber: o.order_number,
      items: o.items,
      subtotal: Number(o.subtotal),
      shipping: Number(o.shipping),
      total: Number(o.total),
      createdAt: o.created_at,
    }))

    res.json(orders)
  } catch {
    res.status(500).json({ error: 'Error al cargar tus pedidos' })
  }
})

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend listo en http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Error iniciando PostgreSQL:', err)
    process.exit(1)
  })