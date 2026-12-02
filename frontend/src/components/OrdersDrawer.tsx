import { motion, AnimatePresence } from 'motion/react'
import { Receipt, X } from 'lucide-react'
import type { OrderRecord } from '../store/useStore'

interface OrdersDrawerProps {
  isOpen: boolean
  onClose: () => void
  orders: OrderRecord[]
  loadingOrders: boolean
}

export function OrdersDrawer({
  isOpen,
  onClose,
  orders,
  loadingOrders,
}: OrdersDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/48 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6D9CA] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Receipt className="h-5 w-5 text-[#21140E]" />
                <h2 className="font-serif text-2xl font-semibold text-[#21140E]">
                  Mis pedidos
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar historial"
                className="rounded-full p-2 transition hover:bg-[#EDE3D6]"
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
                      className="h-32 animate-pulse rounded-2xl border border-[#E6D9CA] bg-white"
                    />
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE6DA] text-[#9A7C64]">
                    <Receipt className="h-7 w-7" />
                  </div>
                  <p className="font-serif mt-4 text-xl font-semibold text-[#21140E]">
                    Sin pedidos registrados
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#7A5E4B]">
                    Tus futuras selecciones aparecerán aquí guardadas con su recibo.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-[#E6D9CA] bg-[#FFFDF9] p-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between border-b border-[#F2EAE0] pb-2.5">
                        <span className="text-xs font-bold tracking-wider text-[#B45309]">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-[#8C6D58]">
                          {new Date(order.createdAt).toLocaleDateString('es-ES')}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#5C4334]">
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
                      <div className="mt-3 flex items-center justify-between border-t border-[#F2EAE0] pt-2.5 text-sm font-bold text-[#21140E]">
                        <span>Total</span>
                        <span className="tabular-nums">
                          {order.total.toFixed(2)} €
                        </span>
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
