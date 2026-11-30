import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE } from '../products'
import type { Product } from '../products'

// RTK Query dipakai untuk data yang datang dari server (API).
// createApi otomatis bikin hook (useGetProductsQuery, dll) dan mengurus
// loading, error, dan cache. Jadi kita gak perlu nulis thunk manual.
export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE }),
  endpoints: (builder) => ({
    // Ambil semua produk
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
    }),
    // Ambil produk berdasarkan category
    getProductsByCategory: builder.query<Product[], string>({
      query: (category) => `/products/category/${category}`,
    }),
  }),
})

// Hook yang siap dipakai di component.
export const { useGetProductsQuery, useGetProductsByCategoryQuery } = productsApi
