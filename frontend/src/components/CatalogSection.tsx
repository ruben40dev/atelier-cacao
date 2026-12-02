import { motion, AnimatePresence } from 'motion/react'
import {
  AlertCircle,
  ArrowUpDown,
  Check,
  Eye,
  Heart,
  Package,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { type Category, type Product } from '../store/useStore'
import { SmartImage } from './SmartImage'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'cacao-desc'

interface CatalogSectionProps {
  categories: Category[]
  selectedCategory: Category
  onSelectCategory: (category: Category) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  products: Product[]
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
}

export function CatalogSection({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  products,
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
}: CatalogSectionProps) {
  return (
    <main id="carta" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-6 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D58]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar tabletas por origen o nota..."
            className="w-full rounded-full border border-[#DFD1C0] bg-white py-2.5 pl-10 pr-9 text-sm outline-none focus:border-[#21140E]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#8C6D58]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="flex flex-col gap-6 border-b border-[#E6D9CA] pb-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B45309]">
              Colección Permanente
            </span>
            <h2 className="font-serif mt-1.5 text-4xl font-semibold tracking-tight text-[#21140E] sm:text-5xl">
              La Carta de Tabletas
            </h2>
            <p className="mt-1.5 text-sm text-[#7A5E4B]">
              {loadingProducts
                ? wakingServer
                  ? 'Conectando con el servidor (si estaba en reposo puede tardar unos segundos)...'
                  : 'Cargando catálogo desde el taller...'
                : `${products.length} ${products.length === 1 ? 'tableta disponible' : 'tabletas disponibles'}`}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#8C6D58]" />
            <select
              aria-label="Ordenar tabletas"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="cursor-pointer rounded-full border border-[#DFD1C0] bg-white px-4 py-2 text-xs font-medium text-[#4A3224] outline-none transition hover:border-[#21140E] focus:border-[#21140E]"
            >
              <option value="featured">Orden: Selección Atelier</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="cacao-desc">Mayor % de cacao</option>
            </select>
          </div>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="mr-1 hidden h-4 w-4 shrink-0 text-[#8C6D58] sm:block" />
          {categories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                  active
                    ? 'text-[#FAF6F0]'
                    : 'border border-[#DFD1C0] bg-white/85 text-[#5C4334] hover:border-[#21140E] hover:bg-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#21140E] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {backendError ? (
        <div className="mt-12 rounded-3xl border border-amber-200 bg-white p-12 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-[#B45309]" />
          <p className="font-serif mt-3 text-2xl font-semibold text-[#21140E]">
            No se pudo conectar con el servidor
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#6B4C3B]">
            El catálogo no ha respondido todavía. Si la demo estaba en reposo, espera unos segundos y vuelve a intentarlo.
          </p>
          <button
            onClick={onRetry}
            className="mt-6 rounded-full bg-[#21140E] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#3A2318]"
          >
            Reintentar conexión
          </button>
        </div>
      ) : loadingProducts ? (
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[26rem] animate-pulse rounded-3xl border border-[#E8DDD0] bg-white"
            />
          ))}
        </div>
      ) : (
        <motion.div
          layout="position"
          className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => {
              const isFav = favorites.includes(product.id)
              const isJustAdded = addedProductId === product.id
              return (
                <motion.article
                  key={product.id}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E6D9CA] bg-[#FFFDF9] shadow-[0_4px_20px_rgba(33,20,14,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CFB89D] hover:shadow-[0_22px_45px_rgba(33,20,14,0.1)]"
                >
                  <div className="relative h-60 overflow-hidden bg-[#EFE6DA]">
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      onClick={() => onSelectProduct(product)}
                      containerClassName="h-full w-full"
                      className="h-full w-full cursor-pointer object-cover transition duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A0F0A]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#21140E]/88 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FAF6F0] backdrop-blur-md">
                        {product.cacao}% Cacao
                      </span>
                      {product.badge && (
                        <span className="rounded-full bg-[#C88A3B] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => onToggleFavorite(product)}
                      className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#21140E] shadow-sm backdrop-blur-md transition hover:bg-white"
                      aria-label={isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                    >
                      <Heart
                        className={`h-4 w-4 transition ${
                          isFav ? 'fill-[#B45309] text-[#B45309]' : ''
                        }`}
                      />
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="absolute bottom-3 left-3.5 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#21140E] opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#FAF6F0]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#B45309]" />
                      Ficha de cata
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6B54]">
                      <span>{product.category}</span>
                      <span>{product.weight}</span>
                    </div>

                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-serif mt-2 cursor-pointer text-[1.45rem] font-semibold leading-tight text-[#21140E] transition group-hover:text-[#9A3412]"
                    >
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9A7C64]">
                      {product.origin}
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5E4435]">
                      {product.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-[#EAE0D3] bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-medium text-[#634838]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-[#EFE6DA]">
                        <div
                          style={{ width: `${product.cacao}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#B45309] to-[#21140E] transition-all duration-500"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="tabular-nums text-2xl font-bold text-[#21140E]">
                            {product.price.toFixed(2)} €
                          </span>
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.93 }}
                          onClick={() => onAddToCart(product)}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium shadow-sm transition ${
                            isJustAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-[#21140E] text-[#FAF6F0] hover:bg-[#3A2318]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="h-4 w-4" />
                              Añadida
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" />
                              Añadir
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {!loadingProducts && !backendError && products.length === 0 && (
        <div className="mt-12 rounded-3xl border border-dashed border-[#D8C7B6] bg-white p-12 text-center">
          <Package className="mx-auto h-10 w-10 text-[#A1826D]" />
          <p className="font-serif mt-3 text-2xl font-semibold text-[#21140E]">
            No encontramos tabletas con ese criterio
          </p>
          <p className="mt-1 text-sm text-[#7A5E4B]">
            Prueba limpiando la búsqueda o explorando todas las cosechas de la carta.
          </p>
          <button
            onClick={onResetFilters}
            className="mt-5 rounded-full bg-[#21140E] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#3A2318]"
          >
            Ver todas las tabletas
          </button>
        </div>
      )}
    </main>
  )
}
