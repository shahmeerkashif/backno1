import { create } from 'zustand'

const STORAGE_KEY = 'onyx_cart_v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { items: [] }
  } catch {
    return { items: [] }
  }
}

function save(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }))
}

export const useCart = create((set, get) => ({
  items: load().items,
  addItem: (product, quantity = 1) => {
    const existing = get().items.find((i) => i.product._id === product._id)
    let items
    if (existing) {
      items = get().items.map((i) => (i.product._id === product._id ? { ...i, quantity: i.quantity + quantity } : i))
    } else {
      items = [...get().items, { product, quantity }]
    }
    set({ items });
    save({ items })
  },
  removeItem: (id) => {
    const items = get().items.filter((i) => i.product._id !== id)
    set({ items });
    save({ items })
  },
  updateQty: (id, quantity) => {
    const items = get().items.map((i) => (i.product._id === id ? { ...i, quantity } : i))
    set({ items });
    save({ items })
  },
  clear: () => {
    set({ items: [] })
    save({ items: [] })
  },
  subtotal: () => get().items.reduce((sum, i) => sum + (i.product.isOnSale && i.product.salePrice ? i.product.salePrice : i.product.price) * i.quantity, 0),
}))

