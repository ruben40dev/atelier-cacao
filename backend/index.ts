import crypto from 'node:crypto'
import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { initDataStore, type DataStore, type OrderItemPayload } from './store'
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
app.use(express.json({ limit: '100kb' }))

const PORT = Number(process.env.PORT) || 3001
const JWT_SECRET = process.env.JWT_SECRET || 'atelier_cacao_dev_secret'
if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  console.warn('AVISO: JWT_SECRET no está definido en producción; usando clave por defecto.')
}

const FREE_SHIPPING_THRESHOLD = 35
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_RESET_ATTEMPTS = 5
const MAX_ITEM_QUANTITY = 50

interface AuthRequest extends Request {
  userId?: number
}

let store: DataStore

function hashResetCode(code: string): string {
  return crypto.createHash('sha256').update(code).digest('hex')
}

function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Debes iniciar sesión para continuar' })
  }

  try {
    const token = header.slice(7)
    const payload = jwt.verify(token, JWT_SECRET) as { userId: number }
    if (typeof payload.userId !== 'number') {
      return res.status(401).json({ error: 'Sesión inválida, inicia sesión de nuevo' })
    }
    req.userId = payload.userId
    next()
  } catch {
    return res.status(401).json({ error: 'Sesión expirada, inicia sesión de nuevo' })
  }
}

app.get('/api/health', async (_req, res) => {
  try {
    await store.isReady()
    res.json({ ok: true, mode: store.mode })
  } catch {
    res.status(500).json({ ok: false })
  }
})

app.get('/api/products', async (_req, res) => {
  try {
    const products = await store.listProducts()
    res.json(products)
  } catch {
    res.status(500).json({ error: 'Error al cargar el catálogo' })
  }
})

app.get('/api/auth/me', authenticate, async (req: AuthRequest, res) => {
  try {
    const user = await store.findUserById(req.userId!)
    if (!user) {
      return res.status(401).json({ error: 'Sesión no válida' })
    }
    res.json({ user })
  } catch {
    res.status(500).json({ error: 'No se pudo comprobar tu sesión' })
  }
})

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body?.name || '').trim()
  const email = String(req.body?.email || '').trim().toLowerCase()
  const password = String(req.body?.password || '')

  if (!name || name.length > 120) {
    return res.status(400).json({ error: 'Introduce un nombre válido (máx. 120 caracteres)' })
  }
  if (!EMAIL_REGEX.test(email) || email.length > 255) {
    return res.status(400).json({ error: 'Introduce un correo electrónico válido' })
  }
  if (password.length < 6 || password.length > 128) {
    return res.status(400).json({ error: 'La contraseña debe tener entre 6 y 128 caracteres' })
  }

  try {
    const existing = await store.findUserByEmail(email)
    if (existing) {
      return res.status(409).json({ error: 'Ya existe una cuenta con este correo' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await store.createUser(name, email, passwordHash)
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
  const email = String(req.body?.email || '').trim().toLowerCase()
  const password = String(req.body?.password || '')

  if (!EMAIL_REGEX.test(email) || !password) {
    return res.status(400).json({ error: 'Introduce tu correo y contraseña' })
  }

  try {
    const existing = await store.findUserByEmail(email)
    if (!existing) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    const valid = await bcrypt.compare(password, existing.password_hash)
    if (!valid) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    const user = { id: existing.id, name: existing.name, email: existing.email }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ user, token })
  } catch {
    res.status(500).json({ error: 'Error al iniciar sesión' })
  }
})

app.post('/api/auth/forgot-password', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase()
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Introduce un correo válido' })
  }

  try {
    const existing = await store.findUserByEmail(email)
    if (!existing) {
      return res.status(404).json({ error: 'No existe ninguna cuenta con ese correo' })
    }

    const code = String(crypto.randomInt(100000, 1000000))
    const codeHash = hashResetCode(code)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

    await store.saveResetCode(email, codeHash, expiresAt)

    const emailSent = await sendResetCodeEmail(email, code).catch(() => false)
    res.json({ ok: true, emailSent, demoCode: emailSent ? undefined : code })
  } catch {
    res.status(500).json({ error: 'No se pudo iniciar la recuperación' })
  }
})

app.post('/api/auth/reset-password', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase()
  const code = String(req.body?.code || '').trim()
  const newPassword = String(req.body?.newPassword || '')

  if (!EMAIL_REGEX.test(email) || !code) {
    return res.status(400).json({ error: 'Introduce el correo y el código de verificación' })
  }
  if (newPassword.length < 6 || newPassword.length > 128) {
    return res.status(400).json({ error: 'La nueva contraseña debe tener entre 6 y 128 caracteres' })
  }

  try {
    const record = await store.getResetCode(email)
    if (!record) {
      return res.status(400).json({ error: 'Código inválido o caducado' })
    }

    if (record.expiresAt.getTime() < Date.now() || record.attempts >= MAX_RESET_ATTEMPTS) {
      await store.deleteResetCode(email)
      return res.status(400).json({
        error: 'Código caducado o con demasiados intentos. Solicita uno nuevo.',
      })
    }

    if (record.codeHash !== hashResetCode(code)) {
      await store.incrementResetAttempts(email)
      return res.status(400).json({ error: 'Código de verificación incorrecto' })
    }

    const passwordHash = await bcrypt.hash(newPassword, 10)
    await store.updateUserPassword(email, passwordHash)
    await store.deleteResetCode(email)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'No se pudo actualizar la contraseña' })
  }
})

app.post('/api/orders', authenticate, async (req: AuthRequest, res) => {
  const incomingItems = req.body?.items as Array<{ productId: string; quantity: number }>
  if (!Array.isArray(incomingItems) || incomingItems.length === 0) {
    return res.status(400).json({ error: 'El carrito está vacío' })
  }

  const aggregated = new Map<string, number>()
  for (const raw of incomingItems) {
    const productId = typeof raw?.productId === 'string' ? raw.productId.trim() : ''
    const qty = Math.floor(Number(raw?.quantity))
    if (!productId || !Number.isFinite(qty) || qty < 1) {
      return res.status(400).json({ error: 'Cantidad o producto no válido en el carrito' })
    }
    const prev = aggregated.get(productId) ?? 0
    aggregated.set(productId, Math.min(MAX_ITEM_QUANTITY, prev + qty))
  }

  try {
    const ids = Array.from(aggregated.keys())
    const foundProducts = await store.findProductsByIds(ids)

    if (foundProducts.length !== ids.length) {
      return res.status(400).json({
        error: 'Alguna tableta del carrito ya no está disponible en el catálogo',
      })
    }

    const productMap = new Map(foundProducts.map((p) => [p.id, p]))
    const verifiedItems: OrderItemPayload[] = []
    let subtotal = 0

    for (const [productId, qty] of aggregated.entries()) {
      const product = productMap.get(productId)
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

    subtotal = Number(subtotal.toFixed(2))
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.5
    const total = Number((subtotal + shipping).toFixed(2))

    const order = await store.createOrder({
      userId: req.userId!,
      items: verifiedItems,
      subtotal,
      shipping,
      total,
    })

    const userRecord = await store.findUserById(req.userId!)
    if (userRecord) {
      sendOrderEmail({
        name: userRecord.name,
        email: userRecord.email,
        orderNumber: order.orderNumber,
        items: verifiedItems,
        subtotal,
        shipping,
        total,
      }).catch((err) => console.error('Error enviando correo de pedido:', err))
    }

    res.status(201).json(order)
  } catch {
    res.status(500).json({ error: 'Error al registrar el pedido' })
  }
})

app.get('/api/orders', authenticate, async (req: AuthRequest, res) => {
  try {
    const orders = await store.listOrdersByUser(req.userId!)
    res.json(orders)
  } catch {
    res.status(500).json({ error: 'Error al cargar tus pedidos' })
  }
})

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err.message === 'Origen no permitido por CORS') {
    return res.status(403).json({ error: err.message })
  }
  return res.status(400).json({ error: 'Solicitud JSON inválida' })
})

initDataStore()
  .then((initializedStore) => {
    store = initializedStore
    app.listen(PORT, () => {
      console.log(`Backend listo en http://localhost:${PORT} (${store.mode})`)
    })
  })
  .catch((err) => {
    console.error('Error iniciando el almacén de datos:', err)
    process.exit(1)
  })
