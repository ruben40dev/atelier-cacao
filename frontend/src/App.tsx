import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import {
  useStore,
  type Category,
  type Product,
  type OrderRecord,
} from './store/useStore'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { CraftMarquee } from './components/CraftMarquee'
import { CatalogSection, type SortOption } from './components/CatalogSection'
import { OriginsStorySection } from './components/OriginsStorySection'
import { Footer } from './components/Footer'
import { ProductDetailModal } from './components/ProductDetailModal'
import { CartDrawer } from './components/CartDrawer'
import { FavoritesDrawer } from './components/FavoritesDrawer'
import { OrdersDrawer } from './components/OrdersDrawer'
import { AuthModal, type AuthMode } from './components/AuthModal'
import { CheckoutSuccessModal } from './components/CheckoutSuccessModal'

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

  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [wakingServer, setWakingServer] = useState(false)
  const [backendError, setBackendError] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)

  const [selectedCategory, setSelectedCategory] = useState<Category>('Todas')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [addedProductId, setAddedProductId] = useState<string | null>(null)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const [isOrdersOpen, setIsOrdersOpen] = useState(false)
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [loadingOrders, setLoadingOrders] = useState(false)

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
  }, [reloadCount])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (selectedProduct) setSelectedProduct(null)
      else if (isAuthOpen) {
        setIsAuthOpen(false)
        setPendingCheckout(false)
      } else if (isCheckoutOpen) setIsCheckoutOpen(false)
      else if (isCartOpen) setIsCartOpen(false)
      else if (isFavoritesOpen) setIsFavoritesOpen(false)
      else if (isOrdersOpen) setIsOrdersOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProduct, isAuthOpen, isCheckoutOpen, isCartOpen, isFavoritesOpen, isOrdersOpen])

  const handleRetryProducts = () => {
    setLoadingProducts(true)
    setBackendError(false)
    setWakingServer(false)
    setReloadCount((count) => count + 1)
  }

  const showToast = (message: string) => setToast(message)

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const openAuthModal = (mode: AuthMode, notice: string | null = null) => {
    setAuthMode(mode)
    setAuthNotice(notice)
    setAuthError(null)
    setResetStep(1)
    setResetEmailSent(false)
    setDemoResetCode(null)
    setResetCode('')
    setNewPassword('')
    setIsAuthOpen(true)
  }

  const fetchOrders = async () => {
    if (!token) return
    setLoadingOrders(true)
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.status === 401) {
        logout()
        setIsOrdersOpen(false)
        openAuthModal('login', 'Tu sesión expiró. Inicia sesión de nuevo.')
        return
      }
      if (res.ok) {
        const data = (await res.json()) as OrderRecord[]
        setOrders(data)
      }
    } finally {
      setLoadingOrders(false)
    }
  }

  const handleOpenOrders = () => {
    setIsOrdersOpen(true)
    fetchOrders()
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.origin.toLowerCase().includes(query) ||
        product.notes.some((n) => n.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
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
  }, [products, selectedCategory, searchQuery, sortBy])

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
        const data = await res.json()
        if (!res.ok) {
          setAuthError(data.error || 'No se pudo crear la cuenta')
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
        const data = await res.json()
        if (!res.ok) {
          setAuthError(data.error || 'Credenciales incorrectas')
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
          const data = await res.json()
          if (!res.ok) {
            setAuthError(data.error || 'Correo no encontrado')
            return
          }
          setResetEmailSent(Boolean(data.emailSent))
          setDemoResetCode(data.demoCode || null)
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
          const data = await res.json()
          if (!res.ok) {
            setAuthError(data.error || 'No se pudo cambiar la contraseña')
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
      setAuthError('No se puede conectar con el servidor backend')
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
        setPendingCheckout(true)
        setIsCartOpen(false)
        openAuthModal('login', 'Tu sesión ha caducado. Inicia sesión para finalizar la compra.')
        return
      }

      const data = await res.json()
      if (!res.ok) {
        showToast(data.error || 'Error al procesar el pedido')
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
    <div className="min-h-screen bg-[#FAF6F0] text-[#21140E] selection:bg-[#3A2318] selection:text-[#FAF6F0]">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#B45309] via-[#E5B973] to-[#C88A3B]"
      />

      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetHome={() => {
          setSelectedCategory('Todas')
          setSearchQuery('')
          setSortBy('featured')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onScrollToSection={scrollToSection}
        isAuthenticated={isAuthenticated}
        user={user}
        onOpenAuth={() => openAuthModal('login')}
        onOpenOrders={handleOpenOrders}
        onLogout={() => {
          logout()
          showToast('Sesión cerrada')
        }}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <HeroSection
        featuredProduct={products[0]}
        onExploreCarta={() => scrollToSection('carta')}
        onExploreOficio={() => scrollToSection('oficio')}
        onSelectFeatured={setSelectedProduct}
      />

      <CraftMarquee />

      <CatalogSection
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        products={filteredProducts}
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
          setSearchQuery('')
          setSortBy('featured')
        }}
      />

      <OriginsStorySection
        products={products}
        onSelectProduct={setSelectedProduct}
      />

      <Footer onScrollToSection={scrollToSection} />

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
          setResetStep(1)
        }}
        onChangeName={setAuthName}
        onChangeEmail={setAuthEmail}
        onChangePassword={setAuthPassword}
        onChangeResetCode={setResetCode}
        onChangeNewPassword={setNewPassword}
        onStartForgot={() => {
          setAuthMode('forgot')
          setAuthError(null)
          setResetStep(1)
          setResetEmailSent(false)
          setDemoResetCode(null)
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
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D4A359]/30 bg-[#21140E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5B973]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
