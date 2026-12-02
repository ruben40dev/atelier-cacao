import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Heart, Minus, Plus, Sparkles, X } from 'lucide-react'
import type { Product } from '../store/useStore'
import { SmartImage } from './SmartImage'

interface ProductDetailModalProps {
  product: Product | null
  isFavorite: boolean
  onClose: () => void
  onToggleFavorite: (product: Product) => void
  onAddMultipleToCart: (product: Product, quantity: number) => void
}

function ProductDetailContent({
  product,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddMultipleToCart,
}: {
  product: Product
  isFavorite: boolean
  onClose: () => void
  onToggleFavorite: (product: Product) => void
  onAddMultipleToCart: (product: Product, quantity: number) => void
}) {
  const [quantity, setQuantity] = useState(1)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      onClick={(e) => e.stopPropagation()}
      className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#E6D9CA] bg-[#FFFDF9] shadow-2xl sm:grid-cols-2"
    >
      <button
        onClick={onClose}
        aria-label="Cerrar ficha"
        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#21140E] shadow-md backdrop-blur-sm transition hover:bg-white"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="relative h-64 bg-[#EFE6DA] sm:h-full">
        <SmartImage
          src={product.image}
          alt={product.name}
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover object-[90%_center]"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-[#C88A3B] px-3 py-1 text-[11px] font-semibold text-white shadow">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col p-7">
        <div className="flex items-center justify-between pr-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B45309]">
            {product.category}
          </span>
          <button
            onClick={() => onToggleFavorite(product)}
            aria-label="Guardar en favoritos"
            className="rounded-full border border-[#EAE0D3] p-2 text-[#21140E] transition hover:border-[#21140E]"
          >
            <Heart
              className={`h-4 w-4 transition ${
                isFavorite ? 'fill-[#B45309] text-[#B45309]' : ''
              }`}
            />
          </button>
        </div>

        <h3 className="font-serif mt-2 text-3xl font-semibold leading-tight text-[#21140E]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-xs font-medium text-[#8A6B54]">
          Origen: {product.origin} · {product.weight}
        </p>

        <div className="mt-5 rounded-2xl border border-[#EFE6DA] bg-[#FAF6F0] p-3.5">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C4334]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#B45309]" />
              Intensidad de cacao
            </span>
            <span className="tabular-nums font-bold text-[#21140E]">
              {product.cacao}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5D8C8]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${product.cacao}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#C88A3B] to-[#21140E]"
            />
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5C4334]">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.notes.map((n) => (
            <span
              key={n}
              className="rounded-full border border-[#EAE0D3] bg-[#FAF6F0] px-3 py-1 text-xs font-medium text-[#5C4334]"
            >
              {n}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE6DA] pt-6">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8A6B54]">
              Total selección
            </span>
            <span className="tabular-nums text-2xl font-bold text-[#21140E]">
              {(product.price * quantity).toFixed(2)} €
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-full border border-[#DFD1C0] bg-white px-2.5 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Reducir cantidad"
                className="rounded-full p-1 text-[#5C4334] transition hover:bg-[#FAF6F0]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums min-w-5 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar cantidad"
                className="rounded-full p-1 text-[#5C4334] transition hover:bg-[#FAF6F0]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onAddMultipleToCart(product, quantity)
                onClose()
              }}
              className="rounded-full bg-[#21140E] px-5 py-3 text-sm font-semibold text-[#FAF6F0] shadow-sm transition hover:bg-[#3A2318]"
            >
              Añadir al carrito
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProductDetailModal({
  product,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddMultipleToCart,
}: ProductDetailModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <ProductDetailContent
            key={product.id}
            product={product}
            isFavorite={isFavorite}
            onClose={onClose}
            onToggleFavorite={onToggleFavorite}
            onAddMultipleToCart={onAddMultipleToCart}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
