import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Heart, Minus, Plus, ShieldCheck, X } from 'lucide-react'
import type { Product } from '../store/useStore'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'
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
  const intensityLabel =
    product.cacao >= 75
      ? 'Intenso y profundo'
      : product.cacao >= 60
        ? 'Equilibrado y aromático'
        : 'Suave y aterciopelado'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#DFD5C6] bg-[#FCFBF8] shadow-2xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar ficha de cata"
        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-[#FCFBF8]/92 text-[#18100C] backdrop-blur-sm transition hover:bg-white"
      >
        <X strokeWidth={1.5} className="h-4 w-4" />
      </button>

      {/* Escenario superior 16:9 íntegro sin recortes verticales */}
      <div className="relative aspect-[16/9] w-full bg-[#160E0A]">
        <SmartImage
          src={product.image}
          alt={product.name}
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 bg-[#140C08]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E4BE80]">
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A6629]">
              {product.category} · {product.origin} · {product.weight}
            </p>
            <h3
              id="product-detail-title"
              className="font-serif mt-1.5 text-2xl font-medium leading-tight text-[#18100C] sm:text-3xl"
            >
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(product)}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className="shrink-0 border border-[#DFD5C6] p-2 text-[#18100C] transition hover:border-[#18100C]"
          >
            <Heart
              strokeWidth={1.5}
              className={`h-4 w-4 transition ${
                isFavorite ? 'fill-[#9A6629] text-[#9A6629]' : ''
              }`}
            />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#523F33]">
          {product.description}
        </p>

        <div className="mt-5 grid gap-4 border-y border-[#E6DDD0] py-4 sm:grid-cols-2 sm:items-center">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#523F33]">
              <span>{intensityLabel}</span>
              <span className="tabular-nums font-mono font-semibold text-[#18100C]">
                {product.cacao}%
              </span>
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden bg-[#EAE2D6]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${product.cacao}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[#18100C]"
              />
            </div>
          </div>

          <div className="sm:border-l sm:border-[#E6DDD0] sm:pl-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
              Notas de cata
            </p>
            <p className="mt-1 text-xs font-medium text-[#18100C]">
              {product.notes.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="tabular-nums font-mono text-2xl font-semibold text-[#18100C]">
              {(product.price * quantity).toFixed(2)} €
            </span>
            <span className="hidden items-center gap-1 text-[11px] text-[#6E5443] sm:inline-flex">
              <ShieldCheck strokeWidth={1.5} className="h-3.5 w-3.5 text-[#9A6629]" />
              Conchado 48h
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 border border-[#D8CCBC] bg-white px-2.5 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Reducir cantidad"
                className="p-1 text-[#523F33] transition hover:text-[#18100C]"
              >
                <Minus strokeWidth={1.5} className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums min-w-5 text-center font-mono text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Aumentar cantidad"
                className="p-1 text-[#523F33] transition hover:text-[#18100C]"
              >
                <Plus strokeWidth={1.5} className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddMultipleToCart(product, quantity)
                onClose()
              }}
              className="rounded-sm bg-[#18100C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
            >
              Añadir a la bolsa
            </button>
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
  const modalRef = useRef<HTMLDivElement>(null)
  useDialogAccessibility(Boolean(product), modalRef, onClose)

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm outline-none"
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
