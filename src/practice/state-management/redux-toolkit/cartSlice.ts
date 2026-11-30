import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '../products'

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

// Dengan createSlice, kita tidak perlu nulis action type dan action creator
// secara manual. Redux Toolkit yang bikinin semuanya.
// Reducer di dalam createSlice boleh "mengubah" state langsung (pakai push, dll)
// karena di belakang layar RTK pakai library Immer.
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
    },

    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find((item) => item.id === action.payload)
      if (item) {
        item.quantity += 1
      }
    },

    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find((item) => item.id === action.payload)
      if (!item) return

      if (item.quantity > 1) {
        item.quantity -= 1
      } else {
        // Kalau quantity tinggal 1, hapus produknya dari cart.
        state.items = state.items.filter((cartItem) => cartItem.id !== item.id)
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },

    clearCart: (state) => {
      state.items = []
    },
  },
})

// Action creator-nya otomatis dibuat dari nama reducer di atas.
export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer
