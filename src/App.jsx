import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useCart } from './context/CartContext'
import AdminLayout from './layouts/AdminLayout'
import UserLayout from './layouts/UserLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import CartPage from './pages/user/CartPage'
import CategoryProductsPage from './pages/user/CategoryProductsPage'
import CheckoutPage from './pages/user/CheckoutPage'
import ColorProductsPage from './pages/user/ColorProductsPage'
import ProductDetailsPage from './pages/user/ProductDetailsPage'
import StorefrontPage from './pages/user/StorefrontPage'

function App() {
  const [search, setSearch] = useState('')
  const { cartCount } = useCart()

  const userLayoutProps = {
    search,
    onSearchChange: setSearch,
    cartCount,
  }

  return (
    <Routes>
      <Route
        path='/'
        element={
          <UserLayout {...userLayoutProps}>
            <StorefrontPage search={search} />
          </UserLayout>
        }
      />
      <Route
        path='/cart'
        element={
          <UserLayout {...userLayoutProps}>
            <CartPage />
          </UserLayout>
        }
      />
      <Route
        path='/checkout'
        element={
          <UserLayout {...userLayoutProps}>
            <CheckoutPage />
          </UserLayout>
        }
      />
      <Route
        path='/shop/category/:categoryName'
        element={
          <UserLayout {...userLayoutProps}>
            <CategoryProductsPage search={search} />
          </UserLayout>
        }
      />
      <Route
        path='/shop/color/:colorName'
        element={
          <UserLayout {...userLayoutProps}>
            <ColorProductsPage search={search} />
          </UserLayout>
        }
      />
      <Route
        path='/product/:productId'
        element={
          <UserLayout {...userLayoutProps}>
            <ProductDetailsPage />
          </UserLayout>
        }
      />
      <Route
        path='/admin'
        element={
          <AdminLayout>
            <AdminDashboardPage />
          </AdminLayout>
        }
      />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
