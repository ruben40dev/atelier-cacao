import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import {
  Award,
  Heart,
  LogOut,
  Receipt,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import type { UserProfile } from '../store/useStore'

interface NavbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onResetHome: () => void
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="sticky top-0 z-40">
      <div className="border-b border-[#3A251B] bg-[#190F0A] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.18em] text-[#E6CEB5] uppercase">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-[#D99B43]" />
          Envío refrigerado gratuito en pedidos desde 35 € · Cacao Bean-to-Bar
        </span>
      </div>

      <header
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#DFD1C0]/90 bg-[#FAF6F0]/92 shadow-[0_8px_30px_rgba(33,20,14,0.06)] backdrop-blur-xl'
            : 'border-[#E8DDD0]/75 bg-[#FAF6F0]/85 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            onClick={onResetHome}
            className="group flex shrink-0 items-center gap-3 text-left"
          >
            <motion.div
              whileHover={{ rotate: -6, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A359]/30 bg-[#21140E] text-[#E8BF7A] shadow-sm"
            >
              <Award className="h-5 w-5" />
            </motion.div>
            <div>
              <span className="font-serif block text-xl font-semibold tracking-[0.06em] text-[#21140E] leading-none">
                ATELIER CACAO
              </span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.24em] text-[#8A6B54]">
                Tabletas de Autor
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4334] xl:flex">
            <button
              onClick={() => onScrollToSection('carta')}
              className="transition hover:text-[#21140E]"
            >
              La Carta
            </button>
            <button
              onClick={() => onScrollToSection('oficio')}
              className="transition hover:text-[#21140E]"
            >
              El Oficio
            </button>
            <button
              onClick={() => onScrollToSection('maridajes')}
              className="transition hover:text-[#21140E]"
            >
              Maridajes
            </button>
          </nav>

          <div className="hidden max-w-sm flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D58]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value)
                  if (e.target.value.trim().length === 1) {
                    onScrollToSection('carta')
                  }
                }}
                placeholder="Buscar origen, % cacao o nota..."
                className="w-full rounded-full border border-[#DFD1C0] bg-white/90 py-2 pl-10 pr-9 text-sm text-[#21140E] placeholder-[#9D8370] outline-none transition focus:border-[#21140E] focus:bg-white focus:ring-2 focus:ring-[#21140E]/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#8C6D58] transition hover:bg-[#F3ECE4] hover:text-[#21140E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={onOpenOrders}
                  className="flex items-center gap-1.5 rounded-full border border-[#DFD1C0] bg-white/90 px-3 py-2 text-xs font-medium text-[#5C4334] transition hover:border-[#21140E] hover:text-[#21140E]"
                  title="Mis pedidos"
                >
                  <Receipt className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">Mis pedidos</span>
                </button>
                <div className="flex items-center gap-2 rounded-full border border-[#DFD1C0] bg-white/90 px-3 py-1.5 text-sm">
                  <User className="h-4 w-4 text-[#6B4C3B]" />
                  <span className="hidden max-w-[96px] truncate font-medium sm:inline">
                    {user.name}
                  </span>
                  <button
                    onClick={onLogout}
                    title="Cerrar sesión"
                    className="ml-0.5 rounded-full p-1 text-[#8C6D58] transition hover:bg-[#FAF6F0] hover:text-[#21140E]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 rounded-full border border-[#DFD1C0] bg-white/90 px-3.5 py-2 text-sm font-medium text-[#21140E] transition hover:border-[#21140E] hover:bg-white"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Acceder</span>
              </button>
            )}

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onOpenFavorites}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD1C0] bg-white/90 text-[#21140E] transition hover:border-[#21140E] hover:bg-white"
              aria-label="Favoritos"
            >
              <Heart className="h-4 w-4" />
              {favoritesCount > 0 && (
                <motion.span
                  key={favoritesCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="tabular-nums absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#B45309] text-[11px] font-semibold text-white shadow-sm"
                >
                  {favoritesCount}
                </motion.span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              className="relative flex items-center gap-2 rounded-full bg-[#21140E] px-4 py-2.5 text-sm font-medium text-[#FAF6F0] shadow-sm transition hover:bg-[#3A2318]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Carrito</span>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="tabular-nums flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D97706] px-1.5 text-xs font-semibold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </header>
    </div>
  )
}
