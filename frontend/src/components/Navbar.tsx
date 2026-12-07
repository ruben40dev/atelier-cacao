import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Heart,
  LogOut,
  Receipt,
  Search,
  User,
  X,
} from 'lucide-react'
import type { UserProfile } from '../store/useStore'
import { AtelierBagIcon, CacaoPodMark } from './AtelierIcons'

interface NavbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onResetHome: () => void
  onOpenPrelude: () => void
  onScrollToSection: (id: string) => void
  isAuthenticated: boolean
  user: UserProfile | null
  onOpenAuth: () => void
  onOpenOrders: () => void
  onLogout: () => void
  favoritesCount: number
  onOpenFavorites: () => void
  cartCount: number
  onOpenCart: () => void
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onResetHome,
  onOpenPrelude,
  onScrollToSection,
  isAuthenticated,
  user,
  onOpenAuth,
  onOpenOrders,
  onLogout,
  favoritesCount,
  onOpenFavorites,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 60)
      return () => window.clearTimeout(t)
    }
  }, [searchOpen])

  const handleSearchInput = (value: string) => {
    onSearchChange(value)
    if (value.trim().length > 0) {
      const cartaEl = document.getElementById('carta')
      if (cartaEl) {
        const top = cartaEl.getBoundingClientRect().top
        if (top > window.innerHeight * 0.55 || top < -cartaEl.offsetHeight) {
          onScrollToSection('carta')
        }
      }
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[#DDD3C3] bg-[#F6F2EB]/94 backdrop-blur-xl'
          : 'border-[#E6DDD0] bg-[#F6F2EB]/90 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="group flex shrink-0 items-center gap-3 text-left"
        >
          <CacaoPodMark className="h-6 w-6 text-[#18100C] transition-transform duration-300 group-hover:scale-105" />
          <div>
            <span className="font-serif block text-xl font-medium leading-none tracking-[0.06em] text-[#18100C]">
              Atelier Cacao
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.24em] text-[#6E5443]">
              Maison Bean-to-Bar
            </span>
          </div>
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C4638] lg:flex"
        >
          <button
            type="button"
            onClick={onOpenPrelude}
            className="whitespace-nowrap border-b border-transparent py-1 text-[#9A6629] transition hover:border-[#9A6629]"
          >
            Bienvenida
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('carta')}
            className="whitespace-nowrap border-b border-transparent py-1 transition hover:border-[#18100C] hover:text-[#18100C]"
          >
            La Carta
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('quienes-somos')}
            className="whitespace-nowrap border-b border-transparent py-1 transition hover:border-[#18100C] hover:text-[#18100C]"
          >
            Quiénes Somos
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('oficio')}
            className="whitespace-nowrap border-b border-transparent py-1 transition hover:border-[#18100C] hover:text-[#18100C]"
          >
            El Oficio
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('maridajes')}
            className="whitespace-nowrap border-b border-transparent py-1 transition hover:border-[#18100C] hover:text-[#18100C]"
          >
            Maridajes
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Cerrar buscador' : 'Buscar en la carta'}
            aria-expanded={searchOpen}
            className={`hidden items-center gap-1.5 px-2 py-1.5 text-xs font-medium transition md:inline-flex ${
              searchOpen || searchQuery
                ? 'text-[#9A6629]'
                : 'text-[#3D2B20] hover:text-[#18100C]'
            }`}
          >
            <Search strokeWidth={1.5} className="h-4 w-4" />
            <span className="hidden xl:inline">Buscar</span>
          </button>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenOrders}
                aria-label="Ver mis pedidos"
                className="inline-flex items-center gap-1.5 border border-[#D8CCBC] px-3 py-1.5 text-xs font-medium text-[#3D2B20] transition hover:border-[#18100C] hover:text-[#18100C]"
              >
                <Receipt strokeWidth={1.5} className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Pedidos</span>
              </button>
              <div className="flex items-center gap-2 border border-[#D8CCBC] px-2.5 py-1.5 text-xs">
                <span className="hidden max-w-[110px] truncate font-medium text-[#18100C] sm:inline">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                  className="text-[#6E5443] transition hover:text-[#18100C]"
                >
                  <LogOut strokeWidth={1.5} className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#3D2B20] transition hover:text-[#18100C]"
            >
              <User strokeWidth={1.5} className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Acceder</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenFavorites}
            aria-label={`Favoritos (${favoritesCount})`}
            className="relative inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-[#3D2B20] transition hover:text-[#18100C]"
          >
            <Heart strokeWidth={1.5} className="h-4 w-4" />
            {favoritesCount > 0 && (
              <span className="tabular-nums font-mono text-[11px] font-semibold text-[#9A6629]">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir bolsa (${cartCount} artículos)`}
            className="inline-flex items-center gap-2 rounded-sm bg-[#18100C] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
          >
            <AtelierBagIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bolsa</span>
            <span className="tabular-nums font-mono">({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Barra de búsqueda desplegable limpia sin comprimir la navegación */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden overflow-hidden border-t border-[#E0D6C8] bg-[#FCFBF8] md:block"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <Search strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#9A6629]" />
              <input
                ref={searchInputRef}
                type="text"
                aria-label="Buscar tabletas por origen, cacao o nota"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Buscar por origen, % cacao o nota aromática (ej. jazmín, pistacho, aove)..."
                className="w-full bg-transparent text-sm text-[#18100C] placeholder-[#7B6251] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="font-mono text-[10px] uppercase tracking-widest text-[#6E5443] hover:text-[#18100C]"
                >
                  Limpiar
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Cerrar buscador"
                className="p-1 text-[#6E5443] hover:text-[#18100C]"
              >
                <X strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
