import { createStore } from 'redux'
import { cartReducer } from './reducer'

export const store = createStore(cartReducer)

// Tipe state dan dispatch biar nanti di component ada autocomplete.
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
