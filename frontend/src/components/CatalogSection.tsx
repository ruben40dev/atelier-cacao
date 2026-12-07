import { motion, AnimatePresence } from 'motion/react'
import {
  AlertCircle,
  Check,
  Heart,
  Package,
  Plus,
  Search,
  X,
} from 'lucide-react'
import { type Category, type Product } from '../store/useStore'
import { CartaPdfIcon } from './AtelierIcons'
import { SmartImage } from './SmartImage'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'cacao-desc'
export type PalateFilter = 'all' | 'suave' | 'equilibrado' | 'intenso'

const PALATE_OPTIONS: Array<{ id: PalateFilter; label: string; hint: string }> = [
  { id: 'all', label: 'Todas', hint: 'Toda la intensidad' },
  { id: 'suave', label: '≤50%', hint: 'Cremosos y lácteos' },
  { id: 'equilibrado', label: '68–72%', hint: 'Florales y armónicos' },
  { id: 'intenso', label: '≥75%', hint: 'Cacao puro y profundo' },
]

interface CatalogSectionProps {
  categories: Category[]
  selectedCategory: Category
  onSelectCategory: (category: Category) => void
  selectedPalate: PalateFilter
  onSelectPalate: (palate: PalateFilter) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  products: Product[]
  totalCatalogCount: number
  loadingProducts: boolean
  wakingServer: boolean
  backendError: boolean
  onRetry: () => void
  favorites: string[]
  addedProductId: string | null
  onSelectProduct: (product: Product) => void
  onAddToCart: (product: Product) => void
  onToggleFavorite: (product: Product) => void
  onResetFilters: () => void
  onDownloadPdf: () => void | Promise<void>
  downloadingPdf?: boolean
}

export function CatalogSection({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedPalate,
  onSelectPalate,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  products,
  totalCatalogCount,
  loadingProducts,
  wakingServer,
  backendError,
  onRetry,
  favorites,
  addedProductId,
  onSelectProduct,
  onAddToCart,
  onToggleFavorite,
  onResetFilters,
  onDownloadPdf,
  downloadingPdf = false,
}: CatalogSectionProps) {
  const hasActiveFilters =
    selectedCategory !== 'Todas' ||
    selectedPalate !== 'all' ||
    searchQuery.trim().length > 0

  return (
    <main id="carta" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 md:hidden">
        <div className="relative flex items-center border-b border-[#CFC2B0] focus-within:border-[#18100C]">
          <Search strokeWidth={1.5} className="pointer-events-none h-4 w-4 shrink-0 text-[#6E5443]" />
          <input
            type="text"
            aria-label="Buscar tabletas por origen, cacao o nota"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar origen, % cacao o nota..."
            className="w-full bg-transparent py-2.5 pl-2.5 pr-8 text-sm text-[#18100C] placeholder-[#7B6251] outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-0 p-1 text-[#6E5443]"
            >
              <X strokeWidth={1.5} className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A6629]">
              Colección Permanente
            </p>
            <h2 className="font-serif mt-1.5 text-4xl font-medium tracking-[-0.015em] text-[#18100C] sm:text-5xl">
              La Carta
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start sm:self-end">
            <span className="font-mono text-[11px] text-[#6E5443]">
              {loadingProducts
                ? wakingServer
                  ? 'Conectando...'
                  : 'Cargando...'
                : `${products.length} ${products.length === 1 ? 'tableta' : 'tabletas'}`}
            </span>

            <button
              type="button"
              onClick={onDownloadPdf}
              disabled={downloadingPdf}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4C6B5] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#18100C] transition hover:border-[#9A6629] hover:text-[#9A6629] disabled:opacity-50"
            >
              <CartaPdfIcon className="h-3.5 w-3.5 text-[#9A6629]" />
              <span>{downloadingPdf ? 'Generando...' : 'Carta PDF'}</span>
            </button>

            <div className="flex items-center gap-2 border-b border-[#D8CCBC] pb-1">
              <select
                aria-label="Ordenar tabletas"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="cursor-pointer bg-transparent text-xs font-semibold text-[#18100C] outline-none"
              >
                <option value="featured">Selección Atelier</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="cacao-desc">Mayor % de cacao</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-y border-[#E0D6C8] py-1 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex items-center gap-6 overflow-x-auto">
            {categories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`relative shrink-0 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                    active ? 'text-[#18100C]' : 'text-[#6E5443] hover:text-[#18100C]'
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="activeCategoryUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#18100C]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pb-2 lg:pb-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E5443]">
              Cacao:
            </span>
            {PALATE_OPTIONS.map((option) => {
              const active = selectedPalate === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  title={option.hint}
                  onClick={() => onSelectPalate(option.id)}
                  className={`border-b py-0.5 font-mono text-[11px] transition ${
                    active
                      ? 'border-[#9A6629] font-semibold text-[#18100C]'
                      : 'border-transparent text-[#6E5443] hover:text-[#18100C]'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {backendError ? (
        <div className="mt-12 border border-[#DFD5C6] bg-[#FCFBF8] p-12 text-center">
          <AlertCircle strokeWidth={1.5} className="mx-auto h-9 w-9 text-[#9A6629]" />
          <p className="font-serif mt-3 text-2xl font-medium text-[#18100C]">
            No se pudo conectar con el servidor
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5C4638]">
            El catálogo no ha respondido todavía. Espera unos segundos y vuelve a intentarlo.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 rounded-sm bg-[#18100C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
          >
            Reintentar conexión
          </button>
        </div>
      ) : loadingProducts ? (
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse border-b border-[#E0D6C8] bg-[#EFE9DF]/60"
            />
          ))}
        </div>
      ) : (
        <motion.div
          layout="position"
          className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => {
              const isFav = favorites.includes(product.id)
              const isJustAdded = addedProductId === product.id
              return (
                <motion.article
                  key={product.id}
                  layout="position"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col border-b border-[#DDD3C4] pb-6"
                >
                  {/* Proporción exacta 16:9 coincidente con 1400×781 sin recortar el envoltorio */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#160E0A]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Ver ficha de cata de ${product.name}`}
                      className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6629]"
                    >
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        containerClassName="h-full w-full"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <span className="pointer-events-none absolute left-3 top-3 bg-[#140C08]/88 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[#F6F2EB] backdrop-blur-xs">
                      {product.cacao}%
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product)}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#F6F2EB]/92 text-[#18100C] backdrop-blur-xs transition hover:bg-white"
                      aria-label={isFav ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
                    >
                      <Heart
                        strokeWidth={1.5}
                        className={`h-4 w-4 transition ${
                          isFav ? 'fill-[#9A6629] text-[#9A6629]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col pt-4">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
                      <span>{product.origin}</span>
                      {product.badge ? (
                        <span className="font-semibold text-[#9A6629]">
                          {product.badge}
                        </span>
                      ) : (
                        <span>{product.weight}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1.5 text-left"
                    >
                      <h3 className="font-serif text-[1.4rem] font-medium leading-snug text-[#18100C] transition group-hover:text-[#7D4F1D]">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-2 text-xs text-[#6B5446]">
                      {product.notes.join(' · ')}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <div className="flex items-baseline gap-3">
                        <span className="tabular-nums font-mono text-lg font-semibold text-[#18100C]">
                          {product.price.toFixed(2)} €
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E5443] underline decoration-[#CFC2B0] underline-offset-4 transition hover:text-[#18100C]"
                        >
                          Cata
                        </button>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onAddToCart(product)}
                        className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                          isJustAdded
                            ? 'bg-emerald-800 text-white'
                            : 'border border-[#18100C] bg-transparent text-[#18100C] hover:bg-[#18100C] hover:text-[#F6F2EB]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check strokeWidth={1.8} className="h-3.5 w-3.5" />
                            Añadida
                          </>
                        ) : (
                          <>
                            <Plus strokeWidth={1.6} className="h-3.5 w-3.5" />
                            Añadir
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {!loadingProducts && !backendError && products.length === 0 && (
        <div className="mt-12 border border-[#E0D6C8] bg-[#FCFBF8] p-14 text-center">
          <Package strokeWidth={1.5} className="mx-auto h-9 w-9 text-[#6E5443]" />
          {totalCatalogCount === 0 && !hasActiveFilters ? (
            <>
              <p className="font-serif mt-3 text-2xl font-medium text-[#18100C]">
                Obrador en preparación
              </p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 rounded-sm bg-[#18100C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
              >
                Actualizar carta
              </button>
            </>
          ) : (
            <>
              <p className="font-serif mt-3 text-2xl font-medium text-[#18100C]">
                Sin coincidencias en la carta
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 rounded-sm bg-[#18100C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
              >
                Ver toda la carta
              </button>
            </>
          )}
        </div>
      )}
    </main>
  )
}
