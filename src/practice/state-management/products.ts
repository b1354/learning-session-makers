// Data produk sekarang diambil dari public API (Fake Store API).
// Semua contoh (redux, redux-toolkit, rtk-query) memakai tipe yang sama.

export const API_BASE = 'https://fakestoreapi.com'

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

// Fake Store API mengembalikan harga dalam USD, jadi kita tampilkan pakai $.
export const formatPrice = (value: number) => `$${value.toFixed(2)}`
