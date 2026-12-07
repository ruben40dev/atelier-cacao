import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, Receipt, X } from 'lucide-react'
import type { OrderRecord } from '../store/useStore'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'

interface OrdersDrawerProps {
  isOpen: boolean
  onClose: () => void
  orders: OrderRecord[]
  loadingOrders: boolean
  ordersError: string | null
  onRetryOrders: () => void
}

export function OrdersDrawer({
  isOpen,
  onClose,
  orders,
  loadingOrders,
  ordersError,
  onRetryOrders,
}: OrdersDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null)
  useDialogAccessibility(isOpen, drawerRef, onClose)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
        >
          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="orders-drawer-title"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 310 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#DFD5C6] bg-[#F6F2EA] shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between border-b border-[#E0D6C8] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Receipt className="h-4 w-4 text-[#18100C]" />
                <h2
                  id="orders-drawer-title"
                  className="font-serif text-2xl font-semibold text-[#18100C]"
                >
                  Mis pedidos
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar historial"
                className="p-2 text-[#523F33] transition hover:bg-[#EAE2D6] hover:text-[#18100C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {loadingOrders ? (
                <div className="space-y-3 py-4">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse border border-[#E0D6C8] bg-[#FCFBF8]"
                    />
                  ))}
                </div>
              ) : ordersError ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <AlertCircle className="h-7 w-7 text-[#9A6629]" />
                  <p className="font-serif mt-4 text-xl font-semibold text-[#18100C]">
                    No se pudo cargar tu historial
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#6E5443]">
                    {ordersError}
                  </p>
                  <button
                    type="button"
                    onClick={onRetryOrders}
                    className="mt-5 rounded-sm bg-[#18100C] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F6F2EA] transition hover:bg-[#2F1F17]"
                  >
                    Reintentar
                  </button>
                </div>
              ) : orders.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Receipt className="h-7 w-7 text-[#8C7260]" />
                  <p className="font-serif mt-4 text-2xl font-semibold text-[#18100C]">
                    Sin pedidos registrados
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#6E5443]">
                    Tus futuras selecciones aparecerán aquí guardadas con su recibo.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-[#DFD5C6] bg-[#FCFBF8] p-4"
                    >
                      <div className="flex items-center justify-between border-b border-[#EAE2D6] pb-2.5">
                        <span className="text-xs font-bold tracking-wider text-[#9A6629]">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-[#6E5443]">
                          {new Date(order.createdAt).toLocaleString('es-ES', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#523F33]">
                        {order.items.map((item) => (
                          <li key={item.id} className="flex justify-between gap-2">
                            <span className="truncate">
                              {item.quantity}x {item.name}
                            </span>
                            <span className="tabular-nums shrink-0 font-medium">
                              {(item.price * item.quantity).toFixed(2)} €
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 space-y-1 border-t border-[#EAE2D6] pt-2.5 text-xs text-[#6E5443]">
                        <div className="flex justify-between">
                          <span>Envío refrigerado</span>
                          <span className="tabular-nums">
                            {order.shipping === 0
                              ? 'Gratis'
                              : `${order.shipping.toFixed(2)} €`}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-sm font-bold text-[#18100C]">
                          <span>Total</span>
                          <span className="tabular-nums">
                            {order.total.toFixed(2)} €
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
