import { motion, AnimatePresence } from 'motion/react'
import { CheckCircle2, Mail } from 'lucide-react'

interface CheckoutSuccessModalProps {
  isOpen: boolean
  orderNumber: string
  userEmail?: string
  onClose: () => void
  onOpenOrders: () => void
}

export function CheckoutSuccessModal({
  isOpen,
  orderNumber,
  userEmail,
  onClose,
  onOpenOrders,
}: CheckoutSuccessModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[2rem] border border-[#E6D9CA] bg-[#FFFDF9] p-8 text-center shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.08 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
            >
              <CheckCircle2 className="h-9 w-9" />
            </motion.div>

            <span className="mt-4 inline-block rounded-full bg-[#FAF6F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              Pedido registrado · {orderNumber}
            </span>

            <h2 className="font-serif mt-3 text-3xl font-semibold text-[#21140E]">
              Gracias por tu compra
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C4334]">
              Tu pedido ha quedado registrado en PostgreSQL y puedes consultarlo cuando quieras en tu historial. No se ha realizado ningún cargo real.
            </p>

            {userEmail && (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
                <Mail className="h-4 w-4 text-emerald-700" />
                Pedido asociado a {userEmail}
              </div>
            )}

            <div className="mt-5 rounded-2xl border border-[#E6D9CA] bg-[#FAF6F0] p-4 text-left text-xs text-[#5C4334]">
              <p className="font-semibold text-[#21140E]">
                Arquitectura aplicada en esta demo:
              </p>
              <ul className="mt-2 space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  API REST en Node.js + Express + PostgreSQL
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Autenticación con bcryptjs, JWT y persistencia de pedidos
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  React + TypeScript + Tailwind CSS + Zustand + Motion
                </li>
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  onClose()
                  onOpenOrders()
                }}
                className="flex-1 rounded-full border border-[#DFD1C0] py-3 text-sm font-semibold text-[#21140E] transition hover:border-[#21140E]"
              >
                Ver mis pedidos
              </button>
              <button
                onClick={onClose}
                className="flex-1 rounded-full bg-[#21140E] py-3 text-sm font-semibold text-white transition hover:bg-[#3A2318]"
              >
                Seguir explorando
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
