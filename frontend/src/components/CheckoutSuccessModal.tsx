import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CheckCircle2, Mail, PackageCheck, ShieldCheck, Truck } from 'lucide-react'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'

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
  const modalRef = useRef<HTMLDivElement>(null)
  useDialogAccessibility(isOpen, modalRef, onClose)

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
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-success-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-sm border border-[#DFD5C6] bg-[#FCFBF8] p-8 text-center shadow-2xl outline-none"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6629]">
              Pedido confirmado · {orderNumber}
            </p>

            <h2
              id="checkout-success-title"
              className="font-serif mt-2 text-3xl font-semibold text-[#18100C]"
            >
              Gracias por tu selección
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#523F33]">
              Hemos recibido tu solicitud en el obrador. Puedes consultar el detalle y estado de este pedido en tu historial cuando lo desees.
            </p>

            {userEmail && (
              <div className="mt-5 flex items-center justify-center gap-2 border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
                <Mail className="h-4 w-4 text-emerald-700" />
                Recibo enviado a {userEmail}
              </div>
            )}

            <div className="mt-5 border-y border-[#E0D6C8] bg-[#F6F2EA] p-4 text-left text-xs text-[#523F33]">
              <p className="font-semibold uppercase tracking-[0.14em] text-[#18100C]">
                Preparación artesanal en curso
              </p>
              <ul className="mt-2.5 space-y-2">
                <li className="flex items-center gap-2.5">
                  <PackageCheck className="h-4 w-4 shrink-0 text-[#9A6629]" />
                  Envoltorio en papel kraft con lámina dorada protectora
                </li>
                <li className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 shrink-0 text-[#9A6629]" />
                  Caja isotérmica con despacho refrigerado en 24h
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#9A6629]" />
                  Pedido de demostración interactiva — sin cargo real
                </li>
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenOrders()
                }}
                className="flex-1 rounded-sm border border-[#D8CCBC] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#18100C] transition hover:border-[#18100C]"
              >
                Ver mis pedidos
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-sm bg-[#18100C] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EA] transition hover:bg-[#2F1F17]"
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
