import { createContext, useContext, useMemo, useState } from 'react'
import { useToast } from './ToastContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const { addToast } = useToast()

  const addToCart = (product, options = {}) => {
    const selectedSize = options.size ?? product.size?.[0] ?? ''
    const qtyToAdd = options.qty ?? 1
    const cartKey = `${product.id}-${selectedSize}`

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey)
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + qtyToAdd } : item
        )
      }
      return [...prev, { ...product, selectedSize, qty: qtyToAdd, cartKey }]
    })
    addToast(`${product.name} added to cart`, 'success')
  }

  const updateQty = (cartKey, action) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartKey !== cartKey) return item
          const qty = action === 'inc' ? item.qty + 1 : item.qty - 1
          return { ...item, qty }
        })
        .filter((item) => item.qty > 0)
    )
  }

  const removeFromCart = (cartKey) => {
    setCart((prev) => {
      const item = prev.find((entry) => entry.cartKey === cartKey)
      if (item) addToast(`${item.name} removed from cart`, 'info')
      return prev.filter((entry) => entry.cartKey !== cartKey)
    })
  }

  const clearCart = () => {
    setCart([])
    addToast('Cart cleared', 'info')
  }

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  )
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  )

  const value = {
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    subtotal,
    cartCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
