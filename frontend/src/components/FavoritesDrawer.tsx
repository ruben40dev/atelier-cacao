import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Heart, Trash2, X } from 'lucide-react'
import type { Product } from '../store/useStore'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'

interface FavoritesDrawerProps {
  isOpen: boolean
  onClose: () => void
  favoriteProducts: Product[]
  onAddToCart: (product: Product) => void
  onToggleFavorite: (product: Product) => void
  onSelectProduct: (product: Product) => void
}

export function FavoritesDrawer({
  isOpen,
  onClose,
  favoriteProducts,
  onAddToCart,
  onToggleFavorite,
  onSelectProduct,
}: FavoritesDrawerProps) {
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
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
        >
          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="favorites-drawer-title"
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
                <Heart strokeWidth={1.5} className="h-4 w-4 text-[#9A6629]" />
                <h2
                  id="favorites-drawer-title"
                  className="font-serif text-2xl font-medium text-[#18100C]"
                >
                  Favoritos ({favoriteProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar favoritos"
                className="p-2 text-[#523F33] transition hover:bg-[#EAE2D6] hover:text-[#18100C]"
              >
                <X strokeWidth={1.5} className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {favoriteProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Heart strokeWidth={1.4} className="h-7 w-7 text-[#8C7260]" />
                  <p className="font-serif mt-4 text-2xl font-medium text-[#18100C]">
                    Sin favoritos aún
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#6E5443]">
                    Pulsa el corazón en tus tabletas preferidas para tenerlas siempre a mano.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E3DACD]">
                  {favoriteProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 py-4"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectProduct(product)
                        }}
                        aria-label={`Ver ficha de ${product.name}`}
                        className="w-24 aspect-[16/9] shrink-0 overflow-hidden bg-[#160E0A]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => {
                            onClose()
                            onSelectProduct(product)
                          }}
                          className="block w-full truncate text-left font-serif text-base font-medium text-[#18100C] hover:text-[#7D4F1D]"
                        >
                          {product.name}
                        </button>
                        <span className="tabular-nums font-mono text-xs font-semibold text-[#9A6629]">
                          {product.price.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className="rounded-sm bg-[#18100C] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F6F2EB] transition hover:bg-[#2F1F17]"
                        >
                          Añadir
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(product)}
                          aria-label={`Quitar ${product.name} de favoritos`}
                          className="p-1.5 text-[#6E5443] transition hover:text-red-700"
                        >
                          <Trash2 strokeWidth={1.5} className="h-4 w-4" />
                        </button>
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
