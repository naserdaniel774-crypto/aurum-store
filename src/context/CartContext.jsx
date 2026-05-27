import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

const parsePrice = (price) => parseFloat(price.split(' ').pop().replace(/,/g, '')) || 0

export function CartProvider({ children }) {
  const [items, setItems]   = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = (product, categorySlug, productIndex, selectedSize, qty) => {
    const id = `${categorySlug}-${productIndex}-${selectedSize}`
    setItems(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing) {
        return prev.map(i => i.id === id ? { ...i, qty: i.qty + qty } : i)
      }
      return [...prev, { id, product, categorySlug, productIndex, selectedSize, qty }]
    })
    setIsOpen(true)
  }

  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id))

  const updateQty = (id, qty) => {
    if (qty < 1) return removeItem(id)
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice = items.reduce((sum, i) => sum + parsePrice(i.product.price) * i.qty, 0)

  return (
    <CartContext.Provider value={{
      items, isOpen, setIsOpen,
      addToCart, removeItem, updateQty, clearCart,
      totalItems, totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
