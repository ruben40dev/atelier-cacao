import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import type { CartItem, Product } from '../store/useStore'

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
  onAddSuggestion,
  onCheckout,
}: CartDrawerProps) {
  const shippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100)
  const cartIds = new Set(cart.map((item) => item.product.id))
  const suggestion =
    subtotal > 0 && subtotal < freeShippingThreshold
      ? allProducts.find((p) => !cartIds.has(p.id))
      : undefined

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
                <ShoppingBag className="h-5 w-5 text-[#21140E]" />
                <h2 className="font-serif text-2xl font-semibold text-[#21140E]">
                  Tu carrito ({totalItems})
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar carrito"
                className="rounded-full p-2 transition hover:bg-[#EDE3D6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-[#E6D9CA] bg-[#FFFDF9] px-6 py-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#5C4334]">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#B45309]" />
                  {subtotal >= freeShippingThreshold
                    ? 'Envío refrigerado gratuito desbloqueado'
                    : `Te faltan ${(freeShippingThreshold - subtotal).toFixed(2)} € para envío gratis`}
                </span>
                <span className="tabular-nums font-semibold">
                  {Math.round(shippingProgress)}%
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EDE3D6]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${shippingProgress}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${
                    subtotal >= freeShippingThreshold
                      ? 'bg-emerald-600'
                      : 'bg-gradient-to-r from-[#C88A3B] to-[#B45309]'
                  }`}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE6DA] text-[#9A7C64]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-serif mt-4 text-xl font-semibold text-[#21140E]">
                    Tu caja está vacía
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#7A5E4B]">
                    Explora nuestras 10 tabletas de origen único y arma tu selección de cata.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {cart.map(({ product, quantity }) => (
                      <motion.div
                        key={product.id}
                        layout="position"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 rounded-2xl border border-[#E6D9CA] bg-[#FFFDF9] p-3.5 shadow-xs"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-base font-semibold leading-tight text-[#21140E]">
                              {product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveFromCart(product.id)}
                              aria-label={`Eliminar ${product.name}`}
                              className="text-[#9E8472] transition hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="tabular-nums mt-0.5 text-xs text-[#8C6D58]">
                            {product.price.toFixed(2)} € / unidad
                          </span>
                          <div className="mt-auto flex items-center justify-between pt-2.5">
                            <div className="flex items-center gap-2 rounded-full border border-[#DFD1C0] bg-white px-2 py-0.5">
                              <button
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                className="p-1 text-[#5C4334] hover:text-[#21140E]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="tabular-nums min-w-4 text-center text-xs font-semibold">
                                {quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                className="p-1 text-[#5C4334] hover:text-[#21140E]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="tabular-nums text-sm font-bold text-[#21140E]">
                              {(product.price * quantity).toFixed(2)} €
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {suggestion && (
                    <div className="mt-4 rounded-2xl border border-dashed border-[#D6C2AD] bg-[#FFFDF9] p-3.5">
                      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Completa tu caja
                      </p>
                      <div className="flex items-center gap-3">
                        <img
                          src={suggestion.image}
                          alt={suggestion.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#21140E]">
                            {suggestion.name}
                          </p>
                          <p className="tabular-nums text-xs text-[#7A5E4B]">
                            {suggestion.price.toFixed(2)} €
                          </p>
                        </div>
                        <button
                          onClick={() => onAddSuggestion(suggestion)}
                          className="shrink-0 rounded-full bg-[#21140E] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#3A2318]"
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
              <div className="border-t border-[#E6D9CA] bg-[#FFFDF9] p-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#6B4C3B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{subtotal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-[#6B4C3B]">
                    <span>Envío refrigerado</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? 'Gratis' : `${shippingCost.toFixed(2)} €`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#EDE3D6] pt-3 text-base font-bold text-[#21140E]">
                    <span>Total</span>
                    <span className="tabular-nums">{total.toFixed(2)} €</span>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={checkoutLoading}
                  onClick={onCheckout}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#21140E] py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-md transition hover:bg-[#3A2318] disabled:opacity-60"
                >
                  {!isAuthenticated && <Lock className="h-4 w-4" />}
                  {checkoutLoading ? 'Procesando pedido...' : 'Finalizar pedido'}
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                {!isAuthenticated && (
                  <p className="mt-2.5 text-center text-xs text-[#8C6D58]">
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
