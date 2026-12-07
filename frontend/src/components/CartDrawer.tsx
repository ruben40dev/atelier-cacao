import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight,
  Lock,
  Minus,
  Plus,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import type { CartItem, Product } from '../store/useStore'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'
import { AtelierBagIcon } from './AtelierIcons'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cart: CartItem[]
  allProducts: Product[]
  totalItems: number
  subtotal: number
  shippingCost: number
  total: number
  freeShippingThreshold: number
  isAuthenticated: boolean
  checkoutLoading: boolean
  onUpdateQuantity: (productId: string, delta: number) => void
  onRemoveFromCart: (productId: string) => void
  onClearCart: () => void
  onAddSuggestion: (product: Product) => void
  onCheckout: () => void
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  allProducts,
  totalItems,
  subtotal,
  shippingCost,
  total,
  freeShippingThreshold,
  isAuthenticated,
  checkoutLoading,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onAddSuggestion,
  onCheckout,
}: CartDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null)
  useDialogAccessibility(isOpen, drawerRef, onClose)

  const shippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100)
  const remaining = Math.max(0, freeShippingThreshold - subtotal)
  const cartIds = new Set(cart.map((item) => item.product.id))
  const candidates = allProducts.filter((p) => !cartIds.has(p.id))

  const suggestion =
    subtotal > 0 && subtotal < freeShippingThreshold && candidates.length > 0
      ? [...candidates].sort((a, b) => {
          const aCovers = a.price >= remaining
          const bCovers = b.price >= remaining
          if (aCovers !== bCovers) return aCovers ? -1 : 1
          return Math.abs(a.price - remaining) - Math.abs(b.price - remaining)
        })[0]
      : undefined

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
        >
          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 310 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#DFD5C6] bg-[#F6F2EB] shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between border-b border-[#E0D6C8] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <AtelierBagIcon className="h-4 w-4 text-[#18100C]" />
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-2xl font-medium text-[#18100C]"
                >
                  Tu bolsa ({totalItems})
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {cart.length > 1 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E5443] transition hover:text-red-700"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar bolsa"
                  className="p-2 text-[#523F33] transition hover:bg-[#EAE2D6] hover:text-[#18100C]"
                >
                  <X strokeWidth={1.5} className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="border-b border-[#E0D6C8] bg-[#FCFBF8] px-6 py-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#523F33]">
                <span className="flex items-center gap-1.5">
                  <Truck strokeWidth={1.5} className="h-4 w-4 text-[#9A6629]" />
                  {subtotal >= freeShippingThreshold
                    ? 'Envío refrigerado gratuito desbloqueado'
                    : `Te faltan ${remaining.toFixed(2)} € para envío gratis`}
                </span>
                <span className="tabular-nums font-mono font-semibold text-[#18100C]">
                  {Math.round(shippingProgress)}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-[#EAE2D6]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${shippingProgress}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full ${
                    subtotal >= freeShippingThreshold
                      ? 'bg-emerald-700'
                      : 'bg-[#9A6629]'
                  }`}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <AtelierBagIcon className="h-7 w-7 text-[#8C7260]" />
                  <p className="font-serif mt-4 text-2xl font-medium text-[#18100C]">
                    Tu bolsa está vacía
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#6E5443]">
                    Explora nuestras 10 tabletas de origen único y arma tu selección de cata.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E3DACD]">
                  <AnimatePresence initial={false}>
                    {cart.map(({ product, quantity }) => (
                      <motion.div
                        key={product.id}
                        layout="position"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 0.22 }}
                        className="flex items-start gap-3.5 py-4"
                      >
                        {/* Miniatura 16:9 intacta sin recortar las letras ni las onzas */}
                        <div className="w-28 aspect-[16/9] shrink-0 overflow-hidden bg-[#160E0A]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-[15px] font-medium leading-snug text-[#18100C]">
                              {product.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => onRemoveFromCart(product.id)}
                              aria-label={`Eliminar ${product.name}`}
                              className="shrink-0 text-[#6E5443] transition hover:text-red-700"
                            >
                              <Trash2 strokeWidth={1.5} className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="tabular-nums mt-0.5 font-mono text-[11px] text-[#6E5443]">
                            {product.price.toFixed(2)} € / ud.
                          </span>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 border border-[#D8CCBC] bg-[#FCFBF8] px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Reducir cantidad de ${product.name}`}
                                className="p-1 text-[#523F33] hover:text-[#18100C]"
                              >
                                <Minus strokeWidth={1.5} className="h-3 w-3" />
                              </button>
                              <span className="tabular-nums min-w-4 text-center font-mono text-xs font-semibold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Aumentar cantidad de ${product.name}`}
                                className="p-1 text-[#523F33] hover:text-[#18100C]"
                              >
                                <Plus strokeWidth={1.5} className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="tabular-nums font-mono text-sm font-semibold text-[#18100C]">
                              {(product.price * quantity).toFixed(2)} €
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {suggestion && (
                    <div className="mt-2 border-t border-dashed border-[#CFC2B0] pt-4">
                      <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6629]">
                        {suggestion.price >= remaining
                          ? 'Desbloquea el envío gratis'
                          : 'Completa tu caja de cata'}
                      </p>
                      <div className="flex items-center gap-3 border border-[#E0D6C8] bg-[#FCFBF8] p-2.5">
                        <div className="w-20 aspect-[16/9] shrink-0 overflow-hidden bg-[#160E0A]">
                          <img
                            src={suggestion.image}
                            alt={suggestion.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm font-medium text-[#18100C]">
                            {suggestion.name}
                          </p>
                          <p className="tabular-nums font-mono text-[11px] text-[#6E5443]">
                            {suggestion.price.toFixed(2)} € · {suggestion.cacao}%
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddSuggestion(suggestion)}
                          className="shrink-0 rounded-sm bg-[#18100C] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F6F2EB] transition hover:bg-[#2F1F17]"
                        >
                          + Añadir
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#E0D6C8] bg-[#FCFBF8] p-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#5C4638]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-mono">{subtotal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-[#5C4638]">
                    <span>Envío refrigerado</span>
                    <span className="tabular-nums font-mono">
                      {shippingCost === 0 ? 'Gratis' : `${shippingCost.toFixed(2)} €`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6DDD0] pt-3 text-base font-bold text-[#18100C]">
                    <span>Total</span>
                    <span className="tabular-nums font-mono">{total.toFixed(2)} €</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={checkoutLoading}
                  onClick={onCheckout}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-sm bg-[#18100C] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F2EB] transition hover:bg-[#2F1F17] disabled:opacity-60"
                >
                  {!isAuthenticated && <Lock strokeWidth={1.5} className="h-3.5 w-3.5" />}
                  {checkoutLoading ? 'Procesando pedido...' : 'Finalizar pedido'}
                  <ArrowRight strokeWidth={1.6} className="h-4 w-4" />
                </button>

                {!isAuthenticated && (
                  <p className="mt-2.5 text-center text-xs text-[#6E5443]">
                    Se requiere cuenta iniciada para confirmar el pedido.
                  </p>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
