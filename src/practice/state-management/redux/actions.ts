import type { Product } from '../products'

// Di Redux biasa (classic), action cuma object biasa yang punya "type".
// Type-nya kita tulis manual pakai string constant biar gak typo.

export const ADD_TO_CART = 'cart/ADD_TO_CART'
export const INCREASE_QUANTITY = 'cart/INCREASE_QUANTITY'
export const DECREASE_QUANTITY = 'cart/DECREASE_QUANTITY'
export const REMOVE_FROM_CART = 'cart/REMOVE_FROM_CART'
export const CLEAR_CART = 'cart/CLEAR_CART'

// Action creator: function yang mengembalikan object action.
// Ini biar component gak perlu nulis object action satu-satu.
// "as const" dipakai supaya TypeScript tahu type-nya harus persis
// 'cart/ADD_TO_CART', bukan string biasa.

export const addToCart = (product: Product) => ({
  type: ADD_TO_CART,
  payload: product,
}) as const

export const increaseQuantity = (id: number) => ({
  type: INCREASE_QUANTITY,
  payload: id,
}) as const

export const decreaseQuantity = (id: number) => ({
  type: DECREASE_QUANTITY,
  payload: id,
}) as const

export const removeFromCart = (id: number) => ({
  type: REMOVE_FROM_CART,
  payload: id,
}) as const

export const clearCart = () => ({
  type: CLEAR_CART,
}) as const
