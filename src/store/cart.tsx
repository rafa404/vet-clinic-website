import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { products, type Product } from '../data/products.ts'

const CART_STORAGE_KEY = 'fern-paw-cart-v1'

export interface CartItem {
  product: Product
  quantity: number
}

interface CartContextValue {
  items: CartItem[]
  subtotal: number
  deliveryCharge: number
  total: number
  totalItems: number
  addItem: (product: Product) => void
  increaseItem: (productId: string) => void
  decreaseItem: (productId: string) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

function readCart(): CartItem[] {
  try {
    const rawCart = window.sessionStorage.getItem(CART_STORAGE_KEY)
    if (!rawCart) {
      return []
    }

    const parsed: unknown = JSON.parse(rawCart)
    if (!Array.isArray(parsed)) return []
    return products.flatMap(product => {
      const quantity = parsed.find(row => row?.id === product.id)?.quantity
      return Number.isInteger(quantity) && quantity > 0 && quantity <= 99 && product.stockStatus !== 'Out of stock' ? [{ product, quantity }] : []
    })
  } catch {
    return []
  }
}

interface CartProviderProps {
  children: React.ReactNode
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => readCart())

  useEffect(() => {
    try {
      window.sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items.map(({product,quantity})=>({id:product.id,quantity}))))
    } catch { /* The cart still works in memory if storage is unavailable. */ }
  }, [items])

  const addItem = useCallback((product: Product) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product.id === product.id)
      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 99) } : item,
        )
      }

      return [...currentItems, { product, quantity: 1 }]
    })
  }, [])

  const increaseItem = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId ? { ...item, quantity: Math.min(item.quantity + 1, 99) } : item,
      ),
    )
  }, [])

  const decreaseItem = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    const deliveryCharge = items.length > 0 ? 80 : 0
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

    return {
      items,
      subtotal,
      deliveryCharge,
      total: subtotal + deliveryCharge,
      totalItems,
      addItem,
      increaseItem,
      decreaseItem,
      removeItem,
      clearCart,
    }
  }, [addItem, clearCart, decreaseItem, increaseItem, items, removeItem])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }

  return context
}
