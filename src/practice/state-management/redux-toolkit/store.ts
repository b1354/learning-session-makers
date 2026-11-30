import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import productsReducer from './productsSlice'

// configureStore adalah cara modern bikin store.
// Kita cuma perlu daftarkan reducer-nya di sini.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
  },
})

// Tipe ini dibuat dari store, jadi kalau nanti nambah reducer baru,
// tipe-nya otomatis ikut update.
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
