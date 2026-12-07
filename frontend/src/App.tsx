import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import {
  useStore,
  type Category,
  type Product,
  type OrderRecord,
} from './store/useStore'
import { Navbar } from './components/Navbar'
import { AtelierPrelude, type PreludeDestination } from './components/AtelierPrelude'
import { HeroSection } from './components/HeroSection'
import { CraftMarquee } from './components/CraftMarquee'
import {
  CatalogSection,
  type PalateFilter,
  type SortOption,
} from './components/CatalogSection'
import { OriginsStorySection } from './components/OriginsStorySection'
import { Footer } from './components/Footer'
import { ProductDetailModal } from './components/ProductDetailModal'
import { CartDrawer } from './components/CartDrawer'
import { FavoritesDrawer } from './components/FavoritesDrawer'
import { OrdersDrawer } from './components/OrdersDrawer'
import { AuthModal, type AuthMode } from './components/AuthModal'
import { CheckoutSuccessModal } from './components/CheckoutSuccessModal'
import { downloadCartaPdf } from './utils/downloadCartaPdf'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/, '')

const CATEGORIES: Category[] = [
  'Todas',
  'Clásicos',
  'Frutos secos',
  'Fruta',
  'Sin azúcares añadidos',
  'Especialidades',
]

const FREE_SHIPPING_THRESHOLD = 35

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

async function safeParseJson<T = Record<string, unknown>>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T
  } catch {
    return null
  }
}

function StorefrontMountEffect({ onMounted }: { onMounted: () => void }) {
  useEffect(() => {
    onMounted()
  }, [onMounted])
  return null
}

export default function App() {
  const {
    user,
    token,
    cart,
    favorites,
    setAuth,
    logout,
    addToCart,
    addItemsToCart,
    removeFromCart,
    updateQuantity,
    syncCartProducts,
    clearCart,
    toggleFavorite,
  } = useStore()

  const isAuthenticated = Boolean(user && token)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  })

  const [showPrelude, setShowPrelude] = useState(true)
  const pendingDestinationRef = useRef<PreludeDestination | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [wakingServer, setWakingServer] = useState(false)
  const [backendError, setBackendError] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)

  const [selectedCategory, setSelectedCategory] = useState<Category>('Todas')
  const [selectedPalate, setSelectedPalate] = useState<PalateFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [addedProductId, setAddedProductId] = useState<string | null>(null)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const [isOrdersOpen, setIsOrdersOpen] = useState(false)
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [loadingOrders, setLoadingOrders] = useState(false)
  const [ordersError, setOrdersError] = useState<string | null>(null)

  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [authNotice, setAuthNotice] = useState<string | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)
  const [authLoading, setAuthLoading] = useState(false)
  const [pendingCheckout, setPendingCheckout] = useState(false)

  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')

  const [resetStep, setResetStep] = useState<1 | 2>(1)
  const [resetCode, setResetCode] = useState('')
  const [resetEmailSent, setResetEmailSent] = useState(false)
  const [demoResetCode, setDemoResetCode] = useState<string | null>(null)
  const [newPassword, setNewPassword] = useState('')

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const [downloadingPdf, setDownloadingPdf] = useState(false)

  useEffect(() => {
    let cancelled = false
    const slowTimer = setTimeout(() => {
      if (!cancelled) setWakingServer(true)
    }, 3000)

    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`)
        if (!res.ok) throw new Error()
        const data = (await res.json()) as Product[]
        if (!cancelled) {
          setProducts(data)
          syncCartProducts(data)
          setBackendError(false)
        }
      } catch {
        if (!cancelled) {
          setBackendError(true)
        }
      } finally {
        clearTimeout(slowTimer)
        if (!cancelled) {
          setWakingServer(false)
          setLoadingProducts(false)
        }
      }
    }

    fetchProducts()
    return () => {
      cancelled = true
      clearTimeout(slowTimer)
    }
  }, [reloadCount, syncCartProducts])

  useEffect(() => {
    if (!token) return
    let cancelled = false

    const verifySession = async () => {
      try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (cancelled) return
        if (res.status === 401) {
          logout()
          setOrders([])
        } else if (res.ok) {
          const data = await safeParseJson<{ user?: { id: number; name: string; email: string } }>(res)
          if (data?.user && !cancelled) {
            setAuth(data.user, token)
          }
        }
      } catch {
        // Ignore transient network failures on session probe
      }
    }

    verifySession()
    return () => {
      cancelled = true
    }
  }, [token, logout, setAuth])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const handleRetryProducts = () => {
    setLoadingProducts(true)
    setBackendError(false)
    setWakingServer(false)
    setReloadCount((count) => count + 1)
  }

  const showToast = (message: string) => setToast(message)

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 64
    const top = Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight)
    )
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  const handleEnterFromPrelude = (destination: PreludeDestination) => {
    pendingDestinationRef.current = destination
    setShowPrelude(false)
  }

  const handleStorefrontMounted = useCallback(() => {
    const dest = pendingDestinationRef.current
    pendingDestinationRef.current = null
    if (!dest) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSection(dest)
      })
    })
  }, [scrollToSection])

  const handleOpenPrelude = () => {
    pendingDestinationRef.current = null
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setShowPrelude(true)
  }

  const handleDownloadCartaPdf = async () => {
    if (downloadingPdf) return
    setDownloadingPdf(true)
    try {
      let catalog = products
      if (catalog.length === 0) {
        const res = await fetch(`${API_URL}/api/products`)
        if (!res.ok) throw new Error('No se pudo obtener la carta')
        catalog = (await res.json()) as Product[]
        setProducts(catalog)
        syncCartProducts(catalog)
        setBackendError(false)
      }
      await downloadCartaPdf(catalog)
      showToast('Carta descargada en PDF')
    } catch {
      showToast('No se pudo generar el PDF en este momento')
    } finally {
      setDownloadingPdf(false)
    }
  }

  const openAuthModal = useCallback((mode: AuthMode, notice: string | null = null) => {
    setAuthMode(mode)
    setAuthNotice(notice)
    setAuthError(null)
    setResetStep(1)
    setResetEmailSent(false)
    setDemoResetCode(null)
    setResetCode('')
    setNewPassword('')
    setIsAuthOpen(true)
  }, [])

  const fetchOrders = async () => {
    if (!token) return
    setLoadingOrders(true)
    setOrdersError(null)
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.status === 401) {
        logout()
        setOrders([])
        setIsOrdersOpen(false)
        openAuthModal('login', 'Tu sesión expiró. Inicia sesión de nuevo.')
        return
      }
      if (!res.ok) {
        const errData = await safeParseJson<{ error?: string }>(res)
        setOrdersError(errData?.error || 'Error al cargar tus pedidos.')
        return
      }
      const data = await safeParseJson<OrderRecord[]>(res)
      if (Array.isArray(data)) {
        setOrders(data)
      }
    } catch {
      setOrdersError('No se pudo conectar con el servidor.')
    } finally {
      setLoadingOrders(false)
    }
  }

  const handleOpenOrders = () => {
    setIsOrdersOpen(true)
    fetchOrders()
  }

  const filteredProducts = useMemo(() => {
    const query = normalizeText(searchQuery.trim())
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory

      const matchesPalate =
        selectedPalate === 'all' ||
        (selectedPalate === 'suave' && product.cacao <= 50) ||
        (selectedPalate === 'equilibrado' && product.cacao > 50 && product.cacao < 75) ||
        (selectedPalate === 'intenso' && product.cacao >= 75)

      const matchesSearch =
        !query ||
        normalizeText(product.name).includes(query) ||
        normalizeText(product.origin).includes(query) ||
        normalizeText(product.category).includes(query) ||
        normalizeText(product.description).includes(query) ||
        `${product.cacao}%`.includes(query) ||
        product.notes.some((n) => normalizeText(n).includes(query))

      return matchesCategory && matchesPalate && matchesSearch
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'cacao-desc') {
      return [...filtered].sort((a, b) => b.cacao - a.cacao)
    }
    return filtered
  }, [products, selectedCategory, selectedPalate, searchQuery, sortBy])

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  )

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  )
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 4.5
  const total = subtotal + shippingCost

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    setAuthLoading(true)

    try {
      if (authMode === 'register') {
        const res = await fetch(`${API_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: authName.trim(),
            email: authEmail.trim(),
            password: authPassword,
          }),
        })
        const data = await safeParseJson<{
          error?: string
          user?: { id: number; name: string; email: string }
          token?: string
        }>(res)
        if (!res.ok || !data?.user || !data?.token) {
          setAuthError(data?.error || 'No se pudo crear la cuenta')
          return
        }
        setAuth(data.user, data.token)
        setIsAuthOpen(false)
        setAuthPassword('')
        showToast(`Te has registrado correctamente, ${data.user.name}`)
        if (pendingCheckout) {
          setPendingCheckout(false)
          setIsCartOpen(true)
        }
      } else if (authMode === 'login') {
        const res = await fetch(`${API_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: authEmail.trim(),
            password: authPassword,
          }),
        })
        const data = await safeParseJson<{
          error?: string
          user?: { id: number; name: string; email: string }
          token?: string
        }>(res)
        if (!res.ok || !data?.user || !data?.token) {
          setAuthError(data?.error || 'Credenciales incorrectas')
          return
        }
        setAuth(data.user, data.token)
        setIsAuthOpen(false)
        setAuthPassword('')
        showToast(`Hola de nuevo, ${data.user.name}`)
        if (pendingCheckout) {
          setPendingCheckout(false)
          setIsCartOpen(true)
        }
      } else if (authMode === 'forgot') {
        if (resetStep === 1) {
          const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: authEmail.trim() }),
          })
          const data = await safeParseJson<{
            error?: string
            emailSent?: boolean
            demoCode?: string
          }>(res)
          if (!res.ok) {
            setAuthError(data?.error || 'Correo no encontrado')
            return
          }
          setResetEmailSent(Boolean(data?.emailSent))
          setDemoResetCode(data?.demoCode || null)
          setResetStep(2)
        } else {
          const res = await fetch(`${API_URL}/api/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: authEmail.trim(),
              code: resetCode.trim(),
              newPassword,
            }),
          })
          const data = await safeParseJson<{ error?: string }>(res)
          if (!res.ok) {
            setAuthError(data?.error || 'No se pudo cambiar la contraseña')
            return
          }
          showToast('Contraseña actualizada. Inicia sesión ahora.')
          setAuthMode('login')
          setResetStep(1)
          setResetEmailSent(false)
          setDemoResetCode(null)
          setResetCode('')
          setNewPassword('')
          setAuthPassword('')
        }
      }
    } catch {
      setAuthError('No se puede conectar con el servidor')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    setAddedProductId(product.id)
    setTimeout(() => {
      setAddedProductId((current) => (current === product.id ? null : current))
    }, 900)
    showToast(`Añadida: ${product.name}`)
  }

  const handleAddMultipleToCart = (product: Product, quantity: number) => {
    addItemsToCart(product, quantity)
    showToast(
      quantity > 1
        ? `Añadidas ${quantity} unidades de ${product.name}`
        : `Añadida: ${product.name}`
    )
  }

  const handleAddPairingToCart = (pairingProducts: Product[]) => {
    pairingProducts.forEach((p) => addToCart(p))
    showToast('Pareja de maridaje añadida al carrito')
    setIsCartOpen(true)
  }

  const handleToggleFavorite = (product: Product) => {
    const isFav = favorites.includes(product.id)
    toggleFavorite(product.id)
    showToast(isFav ? 'Eliminada de favoritos' : 'Guardada en favoritos')
  }

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      setPendingCheckout(true)
      setIsCartOpen(false)
      openAuthModal('register', 'Debes registrarte o iniciar sesión para finalizar tu pedido.')
      return
    }

    setCheckoutLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      })

      if (res.status === 401) {
        logout()
        setOrders([])
        setPendingCheckout(true)
        setIsCartOpen(false)
        openAuthModal('login', 'Tu sesión ha caducado. Inicia sesión para finalizar la compra.')
        return
      }

      const data = await safeParseJson<{ error?: string; orderNumber?: string }>(res)
      if (!res.ok || !data?.orderNumber) {
        showToast(data?.error || 'Error al procesar el pedido')
        return
      }

      setOrderNumber(data.orderNumber)
      setIsCartOpen(false)
      setIsCheckoutOpen(true)
      clearCart()
    } catch {
      showToast('Error de conexión con el servidor')
    } finally {
      setCheckoutLoading(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showPrelude ? (
          <AtelierPrelude
            key="atelier-prelude"
            onEnter={handleEnterFromPrelude}
            onDownloadPdf={handleDownloadCartaPdf}
            downloadingPdf={downloadingPdf}
          />
        ) : (
          <motion.div
            key="atelier-storefront"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen bg-[#F6F2EA] text-[#18100C] selection:bg-[#18100C] selection:text-[#F6F2EA]"
          >
            <StorefrontMountEffect onMounted={handleStorefrontMounted} />
            <motion.div
              style={{ scaleX }}
              className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#9A6629]"
            />

            <Navbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onResetHome={() => {
                setSelectedCategory('Todas')
                setSelectedPalate('all')
                setSearchQuery('')
                setSortBy('featured')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              onOpenPrelude={handleOpenPrelude}
              onScrollToSection={scrollToSection}
              isAuthenticated={isAuthenticated}
              user={user}
              onOpenAuth={() => openAuthModal('login')}
              onOpenOrders={handleOpenOrders}
              onLogout={() => {
                logout()
                setOrders([])
                setOrdersError(null)
                showToast('Sesión cerrada')
              }}
              favoritesCount={favorites.length}
              onOpenFavorites={() => setIsFavoritesOpen(true)}
              cartCount={totalItems}
              onOpenCart={() => setIsCartOpen(true)}
            />

            <HeroSection
              products={products}
              loadingProducts={loadingProducts}
              onExploreCarta={() => scrollToSection('carta')}
              onExploreOficio={() => scrollToSection('oficio')}
              onSelectFeatured={(product) => setSelectedProduct(product)}
            />

            <CraftMarquee />

            <CatalogSection
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedPalate={selectedPalate}
              onSelectPalate={setSelectedPalate}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              products={filteredProducts}
              totalCatalogCount={products.length}
              loadingProducts={loadingProducts}
              wakingServer={wakingServer}
              backendError={backendError}
              onRetry={handleRetryProducts}
              favorites={favorites}
              addedProductId={addedProductId}
              onSelectProduct={setSelectedProduct}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              onResetFilters={() => {
                setSelectedCategory('Todas')
                setSelectedPalate('all')
                setSearchQuery('')
                setSortBy('featured')
              }}
              onDownloadPdf={handleDownloadCartaPdf}
              downloadingPdf={downloadingPdf}
            />

            <OriginsStorySection
              products={products}
              onSelectProduct={setSelectedProduct}
              onAddPairingToCart={handleAddPairingToCart}
            />

            <Footer
              onScrollToSection={scrollToSection}
              onOpenPrelude={handleOpenPrelude}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-[#18100C] selection:bg-[#18100C] selection:text-[#F6F2EA]">

        <ProductDetailModal
          product={selectedProduct}
          isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
          onClose={() => setSelectedProduct(null)}
          onToggleFavorite={handleToggleFavorite}
          onAddMultipleToCart={handleAddMultipleToCart}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          allProducts={products}
          totalItems={totalItems}
          subtotal={subtotal}
          shippingCost={shippingCost}
          total={total}
          freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
          isAuthenticated={isAuthenticated}
          checkoutLoading={checkoutLoading}
          onUpdateQuantity={updateQuantity}
          onRemoveFromCart={removeFromCart}
          onClearCart={() => {
            clearCart()
            showToast('Bolsa vaciada')
          }}
          onAddSuggestion={handleAddToCart}
          onCheckout={handleCheckout}
        />

        <FavoritesDrawer
          isOpen={isFavoritesOpen}
          onClose={() => setIsFavoritesOpen(false)}
          favoriteProducts={favoriteProducts}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          onSelectProduct={setSelectedProduct}
        />

        <OrdersDrawer
          isOpen={isOrdersOpen}
          onClose={() => setIsOrdersOpen(false)}
          orders={orders}
          loadingOrders={loadingOrders}
          ordersError={ordersError}
          onRetryOrders={fetchOrders}
        />

        <AuthModal
          isOpen={isAuthOpen}
          authMode={authMode}
          authNotice={authNotice}
          authError={authError}
          authLoading={authLoading}
          authName={authName}
          authEmail={authEmail}
          authPassword={authPassword}
          resetStep={resetStep}
          resetCode={resetCode}
          resetEmailSent={resetEmailSent}
          demoResetCode={demoResetCode}
          newPassword={newPassword}
          onClose={() => {
            setIsAuthOpen(false)
            setPendingCheckout(false)
          }}
          onSwitchMode={(mode) => {
            setAuthMode(mode)
            setAuthError(null)
            setAuthNotice(null)
            setResetStep(1)
            setResetEmailSent(false)
            setDemoResetCode(null)
          }}
          onChangeName={setAuthName}
          onChangeEmail={setAuthEmail}
          onChangePassword={setAuthPassword}
          onChangeResetCode={setResetCode}
          onChangeNewPassword={setNewPassword}
          onStartForgot={() => {
            setAuthMode('forgot')
            setAuthError(null)
            setAuthNotice(null)
            setResetStep(1)
            setResetEmailSent(false)
            setDemoResetCode(null)
            setResetCode('')
            setNewPassword('')
          }}
          onSubmit={handleAuthSubmit}
        />

        <CheckoutSuccessModal
          isOpen={isCheckoutOpen}
          orderNumber={orderNumber}
          userEmail={user?.email}
          onClose={() => setIsCheckoutOpen(false)}
          onOpenOrders={handleOpenOrders}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-sm border border-[#C89A56]/35 bg-[#160E0A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F6F2EA] shadow-xl"
            >
              <CheckCircle2 className="h-4 w-4 text-[#C6924E]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
