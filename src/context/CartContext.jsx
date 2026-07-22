import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const value = useMemo(() => {
    const addToCart = (book) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === book.id)
        if (existing) {
          return current.map((item) =>
            item.id === book.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        }
        return [...current, { ...book, quantity: 1 }]
      })
    }

    const removeFromCart = (id) => {
      setItems((current) => current.filter((item) => item.id !== id))
    }

    const clearCart = () => setItems([])

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    )

    return {
      items,
      addToCart,
      removeFromCart,
      clearCart,
      itemCount,
      subtotal,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
