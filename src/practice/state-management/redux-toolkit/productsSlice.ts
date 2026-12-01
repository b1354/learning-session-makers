import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { API_BASE } from '../products'
import type { Product } from '../products'

interface ProductsState {
  items: Product[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: '',
}

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch(`${API_BASE}/products`)
    if (!response.ok) {
      throw new Error('Gagal mengambil produk')
    }
    const data = (await response.json()) as Product[]
    return data
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'failed'
        state.error = 'Produk gagal dimuat. Coba refresh halamannya.'
      })
  },
})

export default productsSlice.reducer
