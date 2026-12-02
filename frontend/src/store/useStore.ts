import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Category =
  | 'Todas'
  | 'Clásicos'
  | 'Frutos secos'
  | 'Fruta'
  | 'Sin azúcares añadidos'
  | 'Especialidades'

export interface Product {
  id: string
  name: string
  category: Exclude<Category, 'Todas'>
  cacao: number
  origin: string
  weight: string
  price: number
  description: string
  notes: string[]
  image: string
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface UserProfile {
  id: number
  name: string
  email: string
}

export interface OrderRecord {
  id: number
  orderNumber: string
  items: Array<{
    id: string
    name: string
    price: number
    image: string
    quantity: number
  }>
  subtotal: number
  shipping: number
  total: number
  createdAt: string
}

interface StoreState {
  user: UserProfile | null
  token: string | null
  cart: CartItem[]
  favorites: string[]
  setAuth: (user: UserProfile, token: string) => void
  logout: () => void
  addToCart: (product: Product) => void
  addItemsToCart: (product: Product, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, delta: number) => void
  clearCart: () => void
  toggleFavorite: (productId: string) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      cart: [],
      favorites: [],
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.product.id === product.id)
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            }
          }
          return { cart: [...state.cart, { product, quantity: 1 }] }
        }),
      addItemsToCart: (product, quantity) =>
        set((state) => {
          const safeQty = Math.max(1, Math.floor(quantity))
          const existing = state.cart.find((item) => item.product.id === product.id)
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + safeQty }
                  : item
              ),
            }
          }
          return { cart: [...state.cart, { product, quantity: safeQty }] }
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),
      updateQuantity: (productId, delta) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ cart: [] }),
      toggleFavorite: (productId) =>
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId],
        })),
    }),
    {
      name: 'atelier-cacao-v2',
    }
  )
)