import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'ragheed-bookstore-cart'
const ORDER_KEY = 'ragheed-bookstore-last-order'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function loadLastOrder() {
  try {
    const raw = sessionStorage.getItem(ORDER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function calcTotals(items) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const shipping = itemCount === 0 ? 0 : subtotal >= 50 ? 0 : 4.99
  const tax = Number((subtotal * 0.08).toFixed(2))
  const total = Number((subtotal + shipping + tax).toFixed(2))
  return { itemCount, subtotal, shipping, tax, total }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [lastOrder, setLastOrder] = useState(loadLastOrder)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const { itemCount, subtotal, shipping, tax, total } = calcTotals(items)

    const addToCart = (book, quantity = 1) => {
      const qty = Math.max(1, Number(quantity) || 1)
      setItems((current) => {
        const existing = current.find((item) => item.id === book.id)
        if (existing) {
          return current.map((item) =>
            item.id === book.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          )
        }
        return [
          ...current,
          {
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            coverColor: book.coverColor,
            quantity: qty,
          },
        ]
      })
    }

    const removeFromCart = (id) => {
      setItems((current) => current.filter((item) => item.id !== id))
    }

    const updateQuantity = (id, quantity) => {
      const next = Math.max(0, Number(quantity) || 0)
      if (next === 0) {
        setItems((current) => current.filter((item) => item.id !== id))
        return
      }
      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, quantity: next } : item,
        ),
      )
    }

    const clearCart = () => setItems([])

    const placeOrder = (customer) => {
      const totals = calcTotals(items)
      const order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        customer,
        items: items.map((item) => ({ ...item })),
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
      }
      setLastOrder(order)
      sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
      setItems([])
      return order
    }

    return {
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      placeOrder,
      lastOrder,
      itemCount,
      subtotal,
      shipping,
      tax,
      total,
    }
  }, [items, lastOrder])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
