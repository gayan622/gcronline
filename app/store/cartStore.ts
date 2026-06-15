import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: number
  name: string
  price: number          // original price (LKR)
  discountedPrice: number
  qty: number
  image?: string
  slug: string
}

interface CartState {
  items: CartItem[]
  couponCode: string | null
  couponDiscount: number   // percentage 0–100
  couponApplied: boolean

  // Actions
  addItem:       (item: Omit<CartItem, 'qty'>) => void
  removeItem:    (id: number) => void
  updateQty:     (id: number, qty: number) => void
  clearCart:     () => void
  applyCoupon:   (code: string, discount: number) => void
  removeCoupon:  () => void

  // Derived
  totalItems:    () => number
  subtotal:      () => number
  discountAmount:() => number
  total:         () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      couponDiscount: 0,
      couponApplied: false,

      addItem: (newItem) => {
        set((state) => {
          const existing = state.items.find((i) => i.id === newItem.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i
              ),
            }
          }
          return { items: [...state.items, { ...newItem, qty: 1 }] }
        })
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQty: (id, qty) => {
        if (qty < 1) {
          get().removeItem(id)
          return
        }
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
        }))
      },

      clearCart: () =>
        set({ items: [], couponCode: null, couponDiscount: 0, couponApplied: false }),

      applyCoupon: (code, discount) =>
        set({ couponCode: code, couponDiscount: discount, couponApplied: true }),

      removeCoupon: () =>
        set({ couponCode: null, couponDiscount: 0, couponApplied: false }),

      totalItems: () => get().items.reduce((s, i) => s + i.qty, 0),

      subtotal: () =>
        get().items.reduce((s, i) => s + i.discountedPrice * i.qty, 0),

      discountAmount: () => {
        const sub = get().subtotal()
        const pct = get().couponDiscount
        return Math.round(sub * (pct / 100))
      },

      total: () => get().subtotal() - get().discountAmount(),
    }),
    {
      name: 'gayan622-cart',
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        couponDiscount: state.couponDiscount,
        couponApplied: state.couponApplied,
      }),
    }
  )
)
