import type { Product } from '../products'
import {
  ADD_TO_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  REMOVE_FROM_CART,
  CLEAR_CART,
} from './actions'

export interface CartItem extends Product {
  quantity: number
}

export interface CartState {
  items: CartItem[]
}

// State awal cart masih kosong.
export const initialState: CartState = {
  items: [],
}

// Ini daftar action yang boleh masuk ke reducer.
type CartAction =
  | { type: typeof ADD_TO_CART; payload: Product }
  | { type: typeof INCREASE_QUANTITY; payload: number }
  | { type: typeof DECREASE_QUANTITY; payload: number }
  | { type: typeof REMOVE_FROM_CART; payload: number }
  | { type: typeof CLEAR_CART }

// Reducer itu function murni: (state lama, action) => state baru.
// Jangan ubah state langsung, kita selalu bikin object baru.
export const cartReducer = (
  state: CartState = initialState,
  action: CartAction
): CartState => {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      // Kalau produknya sudah ada, cukup tambah quantity-nya.
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }

      // Kalau belum ada, masukkan produk baru dengan quantity 1.
      return {
        ...state,
        items: [...state.items, { ...product, quantity: 1 }],
      }
    }

    case INCREASE_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      }

    case DECREASE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          // Kalau quantity jadi 0, produknya kita hapus dari cart.
          .filter((item) => item.quantity > 0),
      }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      }

    case CLEAR_CART:
      return initialState

    default:
      return state
  }
}
