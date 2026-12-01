import { lazy } from 'react'
import { Route, Routes } from 'react-router'

import BuggyComponent from '../practice/advanced-react/error-boundaries-and-suspense/BuggyComponent'
import ProductListPage from '../pages/ProductListPage'

const Index = lazy(() => import('../pages/Index'))
const About = lazy(() => import('../pages/About'))
const FormPage = lazy(() => import('../pages/FormPage'))
const LoginPage = lazy(() => import('../pages/LoginPage'))
const CheckoutPage = lazy(() => import('../pages/CheckoutPage'))
const CallbackPage = lazy(() => import('../pages/CallbakPage'))
const LazyLoadingPage = lazy(() => import('../pages/LazyLoadingPage'))
const ReduxClassicPage = lazy(() => import('../pages/ReduxClassicPage'))
const ReduxToolkitPage = lazy(() => import('../pages/ReduxToolkitPage'))
const RtkQueryPage = lazy(() => import('../pages/RtkQueryPage'))
const ReactQueryPage = lazy(() => import('../pages/ReactQueryPage'))
const SwrPage = lazy(() => import('../pages/SwrPage'))
const ZustandPage = lazy(() => import('../pages/ZustandPage'))
const NotFound = lazy(() => import('../pages/NotFound'))


const IndexRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/form" element={<FormPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/callback" element={<CallbackPage />} />
      <Route path="/lazy-loading" element={<LazyLoadingPage />} />
      <Route path="/buggy-component" element={<BuggyComponent />} />
      <Route path="/redux" element={<ReduxClassicPage />} />
      <Route path="/redux-toolkit" element={<ReduxToolkitPage />} />
      <Route path="/rtk-query" element={<RtkQueryPage />} />
      <Route path='/products' element={<ProductListPage />} />
      <Route path='/react-query' element={<ReactQueryPage />} />
      <Route path='/swr' element={<SwrPage />} />
      <Route path='/zustand' element={<ZustandPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default IndexRoutes