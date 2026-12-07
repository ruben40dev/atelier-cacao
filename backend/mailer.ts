import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const FRONTEND_URL = (
  process.env.FRONTEND_URL ||
  process.env.CORS_ORIGIN ||
  (process.env.NODE_ENV === 'production'
    ? 'https://atelier-cacao.vercel.app'
    : 'http://localhost:5173')
)
  .split(',')[0]
  .trim()
  .replace(/\/+$/, '')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
})

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isMailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD)
}

interface EmailLayoutParams {
  eyebrow: string
  kicker: string
  title: string
  bodyHtml: string
  footerNote: string
}

function renderEmailLayout({
  eyebrow,
  kicker,
  title,
  bodyHtml,
  footerNote,
}: EmailLayoutParams) {
  return `
    <div style="margin:0;padding:44px 16px;background-color:#F5EFE6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#21140E;">
      <div style="max-width:580px;margin:0 auto;background:#FFFDF9;border:1px solid #E5D7C6;border-radius:24px;overflow:hidden;box-shadow:0 16px 40px rgba(33,20,14,0.08);">
        <div style="background:linear-gradient(160deg,#190F0B 0%,#2B1A12 100%);padding:36px 32px;text-align:center;border-bottom:2px solid #C88A3B;">
          <p style="margin:0;font-size:10px;letter-spacing:3.5px;text-transform:uppercase;color:#E5B973;font-weight:700;">${eyebrow}</p>
          <h1 style="margin:10px 0 4px;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:600;letter-spacing:3px;color:#FAF6F0;">ATELIER CACAO</h1>
          <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:13px;color:#CBB5A0;">Alta Chocolatería Bean-to-Bar</p>
        </div>

        <div style="padding:38px 34px 30px;">
          <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:2.2px;color:#B45309;font-weight:700;">${kicker}</p>
          <h2 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:600;line-height:1.25;color:#21140E;">${title}</h2>
          ${bodyHtml}
          <div style="margin:28px 0 0;text-align:center;">
            <a href="${escapeHtml(FRONTEND_URL)}" style="display:inline-block;background:#21140E;color:#FAF6F0;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;padding:13px 28px;border-radius:999px;">
              Visitar Atelier Cacao
            </a>
          </div>
        </div>

        <div style="background:#FAF6F0;border-top:1px solid #EAE0D3;padding:20px 34px;text-align:center;">
          <p style="margin:0;font-size:12px;line-height:1.6;color:#8A6B54;">${footerNote}</p>
          <p style="margin:8px 0 0;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#B09782;">
            Cacao de Finca Única · Envío Refrigerado 24h
          </p>
        </div>
      </div>
    </div>
  `
}

export async function sendWelcomeEmail(name: string, email: string) {
  if (!isMailConfigured()) return false
  const safeName = escapeHtml(name)

  const html = renderEmailLayout({
    eyebrow: 'Bienvenida al Taller',
    kicker: 'Cuenta confirmada',
    title: `Un placer recibirte, ${safeName}`,
    bodyHtml: `
      <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#5C4334;">
        Tu cuenta en <strong>Atelier Cacao</strong> ya está activa. Desde ahora puedes guardar tus tabletas de origen favoritas, repetir pedidos y consultar tu historial de catas en cualquier momento.
      </p>
      <div style="background:#FAF6F0;border:1px solid #E5D7C6;border-left:3px solid #C88A3B;border-radius:14px;padding:18px 20px;margin:22px 0;">
        <p style="margin:0;font-size:11px;text-transform:uppercase;letter-spacing:1.8px;color:#8A6B54;font-weight:700;">Cortesía del Atelier</p>
        <p style="margin:6px 0 0;font-size:15px;font-weight:700;color:#21140E;">Envío refrigerado gratuito en pedidos desde 35 €</p>
        <p style="margin:4px 0 0;font-size:13px;color:#6B4C3B;">Embalaje isotérmico para preservar el templado y aroma intactos.</p>
      </div>
    `,
    footerNote:
      'Correo enviado automáticamente desde Atelier Cacao · Obrador artesanal Bean-to-Bar.',
  })

  await transporter.sendMail({
    from: `"Atelier Cacao" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Bienvenido a Atelier Cacao · Tu cuenta está lista',
    html,
  })
  console.log(`Correo de registro enviado a ${email}`)
  return true
}

interface OrderEmailParams {
  name: string
  email: string
  orderNumber: string
  items: Array<{ name: string; price: number; quantity: number }>
  subtotal: number
  shipping: number
  total: number
}

export async function sendOrderEmail({
  name,
  email,
  orderNumber,
  items,
  subtotal,
  shipping,
  total,
}: OrderEmailParams) {
  if (!isMailConfigured()) return false
  const safeName = escapeHtml(name)
  const safeOrderNumber = escapeHtml(orderNumber)

  const itemsRows = items
    .map(
      (item) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #EFE6DA;font-size:14px;color:#21140E;">
            <span style="display:inline-block;min-width:26px;font-weight:700;color:#B45309;">${item.quantity}x</span>
            ${escapeHtml(item.name)}
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #EFE6DA;font-size:14px;color:#21140E;text-align:right;font-weight:700;white-space:nowrap;">
            ${(item.price * item.quantity).toFixed(2)} €
          </td>
        </tr>
      `
    )
    .join('')

  const html = renderEmailLayout({
    eyebrow: 'Confirmación de Pedido',
    kicker: `Pedido ${safeOrderNumber}`,
    title: `Gracias por tu selección, ${safeName}`,
    bodyHtml: `
      <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#5C4334;">
        Hemos registrado tu pedido en nuestro taller. Preparamos cada tableta en envoltorio kraft protector para su envío refrigerado en 24 horas.
      </p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
        ${itemsRows}
      </table>
      <div style="background:#FAF6F0;border:1px solid #E5D7C6;border-radius:16px;padding:18px 20px;font-size:14px;color:#5C4334;">
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:4px 0;">Subtotal</td>
            <td style="padding:4px 0;text-align:right;font-weight:600;">${subtotal.toFixed(2)} €</td>
          </tr>
          <tr>
            <td style="padding:4px 0;">Envío refrigerado</td>
            <td style="padding:4px 0;text-align:right;font-weight:600;color:${shipping === 0 ? '#047857' : '#21140E'};">${shipping === 0 ? 'Gratis' : `${shipping.toFixed(2)} €`}</td>
          </tr>
          <tr>
            <td style="padding:12px 0 0;border-top:1px solid #DFD1C0;font-size:16px;font-weight:700;color:#21140E;">Total</td>
            <td style="padding:12px 0 0;border-top:1px solid #DFD1C0;text-align:right;font-size:17px;font-weight:700;color:#21140E;">${total.toFixed(2)} €</td>
          </tr>
        </table>
      </div>
    `,
    footerNote:
      'Este pedido corresponde a una demostración interactiva en Atelier Cacao y no conlleva ningún cargo real.',
  })

  await transporter.sendMail({
    from: `"Atelier Cacao" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `Confirmación de tu pedido ${orderNumber} · Atelier Cacao`,
    html,
  })
  console.log(`Correo de pedido ${orderNumber} enviado a ${email}`)
  return true
}

export async function sendResetCodeEmail(email: string, code: string) {
  if (!isMailConfigured()) return false
  const safeCode = escapeHtml(code)

  const html = renderEmailLayout({
    eyebrow: 'Seguridad de Cuenta',
    kicker: 'Restablecer acceso',
    title: 'Tu código de recuperación',
    bodyHtml: `
      <p style="margin:0 0 22px;font-size:15px;line-height:1.7;color:#5C4334;">
        Introduce este código de verificación en los próximos <strong>10 minutos</strong> para elegir una nueva contraseña:
      </p>
      <div style="text-align:center;margin:8px 0 12px;">
        <div style="display:inline-block;background:#FAF6F0;border:1px solid #DFD1C0;border-radius:16px;padding:18px 34px;font-family:Georgia,'Times New Roman',serif;font-size:32px;font-weight:700;letter-spacing:8px;color:#21140E;">
          ${safeCode}
        </div>
      </div>
    `,
    footerNote:
      'Si no has solicitado restablecer tu contraseña, puedes ignorar este mensaje con total tranquilidad.',
  })

  await transporter.sendMail({
    from: `"Atelier Cacao" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Código de recuperación · Atelier Cacao',
    html,
  })
  console.log(`Código de recuperación enviado a ${email}`)
  return true
}
