import { createStore } from 'redux'
import { cartReducer } from './reducer'

// Ini cara lama bikin store pakai createStore.
// Sekarang createStore sudah dianggap deprecated, dan biasanya kita pakai
// configureStore dari Redux Toolkit (lihat folder redux-toolkit).
// Tapi untuk belajar konsep Redux, createStore paling gampang dipahami.
export const store = createStore(cartReducer)

// Tipe state dan dispatch biar nanti di component ada autocomplete.
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
