import { configureStore } from '@reduxjs/toolkit'
import { productsApi } from './productsApi'
// Cart-nya kita pakai slice yang sama dari contoh redux-toolkit,
// biar gak nulis ulang logic cart yang sama.
import cartReducer from '../redux-toolkit/cartSlice'

// RTK Query butuh dua hal di store:
// 1. reducer-nya (productsApi.reducer)
// 2. middleware-nya (productsApi.middleware) supaya cache & fetch jalan.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
