import * as React from "react"
import type { FoodItem, Restaurant } from "@/data/restaurants"

export type CartItem = {
  item: FoodItem
  restaurant: Restaurant
  quantity: number
}

type CartContextType = {
  items: CartItem[]
  addItem: (item: FoodItem, restaurant: Restaurant) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
  cartRestaurant: Restaurant | null
}

const CartContext = React.createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])

  const cartRestaurant = items.length > 0 ? items[0].restaurant : null

  const addItem = (item: FoodItem, restaurant: Restaurant) => {
    setItems((prev) => {
      if (prev.length > 0 && prev[0].restaurant.id !== restaurant.id) {
        if (!window.confirm(`Your cart has items from ${prev[0].restaurant.name}. Clear cart and add new item?`)) {
          return prev
        }
        return [{ item, restaurant, quantity: 1 }]
      }
      const existing = prev.find((c) => c.item.id === item.id)
      if (existing) {
        return prev.map((c) => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      }
      return [...prev, { item, restaurant, quantity: 1 }]
    })
  }

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((c) => c.item.id !== itemId))
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }
    setItems((prev) => prev.map((c) => c.item.id === itemId ? { ...c, quantity } : c))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, c) => sum + c.quantity, 0)
  const totalPrice = items.reduce((sum, c) => sum + c.item.price * c.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice, cartRestaurant }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
