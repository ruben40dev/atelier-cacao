import { motion, AnimatePresence } from 'motion/react'
import { Heart, Trash2, X } from 'lucide-react'
import type { Product } from '../store/useStore'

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
                <Heart className="h-5 w-5 text-[#B45309]" />
                <h2 className="font-serif text-2xl font-semibold text-[#21140E]">
                  Favoritos ({favoriteProducts.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar favoritos"
                className="rounded-full p-2 transition hover:bg-[#EDE3D6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {favoriteProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE6DA] text-[#9A7C64]">
                    <Heart className="h-7 w-7" />
                  </div>
                  <p className="font-serif mt-4 text-xl font-semibold text-[#21140E]">
                    Sin favoritos aún
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#7A5E4B]">
                    Pulsa el corazón en tus tabletas preferidas para tenerlas siempre a mano.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {favoriteProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#E6D9CA] bg-[#FFFDF9] p-3.5"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        onClick={() => {
                          onClose()
                          onSelectProduct(product)
                        }}
                        className="h-16 w-16 cursor-pointer rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h4
                          onClick={() => {
                            onClose()
                            onSelectProduct(product)
                          }}
                          className="font-serif cursor-pointer truncate text-base font-semibold text-[#21140E] hover:text-[#9A3412]"
                        >
                          {product.name}
                        </h4>
                        <span className="tabular-nums text-sm font-bold text-[#B45309]">
                          {product.price.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onAddToCart(product)}
                          className="rounded-full bg-[#21140E] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#3A2318]"
                        >
                          Añadir
                        </button>
                        <button
                          onClick={() => onToggleFavorite(product)}
                          aria-label={`Quitar ${product.name} de favoritos`}
                          className="rounded-full p-1.5 text-[#9E8472] transition hover:bg-[#FAF6F0] hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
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
