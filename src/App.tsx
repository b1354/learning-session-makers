import './App.css'
import { useReducer, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import LazyFallback from './components/LazyFallback'
import { CartContext } from './practice/advanced-react/CartContext'
import ErrorBoundary from './components/ErrorBoundary'
import HocRoutes from './routes/HocRoutes'
import IndexRoutes from './routes/IndexRoutes'

interface ICart {
  name: string
  price: number
  imageSrc?: string
}

const cartReducer = (state: ICart[], action: { type: string; payload?: any }): ICart[] => {
  switch (action.type) {
    case 'ADD_ITEM':
      return [...state, action.payload]
    case 'REMOVE_ITEM':
      return state.filter((_, index) => index !== action.payload)
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

function App() {
  const [cart, dispatch] = useReducer(cartReducer, [])

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <CartContext.Provider value={{ cart, dispatch }}>
          <Suspense fallback={<LazyFallback />}>
            <Routes>
              {/* Hoc Routes */}
              <Route path='/hoc/*' element={<HocRoutes />} />

              {/* index routing */}
              <Route path="/*" element={<IndexRoutes />} />
            </Routes>
          </Suspense>
        </CartContext.Provider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App
