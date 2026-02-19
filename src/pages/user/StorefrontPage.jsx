import { useEffect, useMemo, useRef, useState } from 'react'
import CartDrawer from '../../components/user/CartDrawer'
import CategoriesSection from '../../components/user/CategoriesSection'
import FeaturedProductsSection from '../../components/user/FeaturedProductsSection'
import HeroSection from '../../components/user/HeroSection'
import NewsletterSection from '../../components/user/NewsletterSection'
import SecondaryHeroSection from '../../components/user/SecondaryHeroSection'
import ShopByCategorySection from '../../components/user/ShopByCategorySection'
import ShopByColorSection from '../../components/user/ShopByColorSection'
import TestimonialsSection from '../../components/user/TestimonialsSection'
import WhyChooseUsSection from '../../components/user/WhyChooseUsSection'
import { products } from '../../data/products'

function StorefrontPage({ search, cartOpenSignal, onCartCountChange }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])
  const featuredRef = useRef(null)

  const categories = ['All', ...new Set(products.map((item) => item.category))]

  const filteredProducts = useMemo(() => {
    let result = products.filter((item) => {
      const categoryMatch =
        activeCategory === 'All' || item.category === activeCategory
      const searchMatch = item.name
        .toLowerCase()
        .includes(search.trim().toLowerCase())
      return categoryMatch && searchMatch
    })

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [activeCategory, search, sortBy])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    setCartOpen(true)
  }

  const updateQty = (id, action) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item
          const qty = action === 'inc' ? item.qty + 1 : item.qty - 1
          return { ...item, qty }
        })
        .filter((item) => item.qty > 0)
    )
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const featuredProducts = filteredProducts.slice(0, 12)

  useEffect(() => {
    onCartCountChange(cartCount)
  }, [cartCount, onCartCountChange])

  useEffect(() => {
    if (cartOpenSignal > 0) {
      setCartOpen(true)
    }
  }, [cartOpenSignal])

  const handleShopNow = () => {
    featuredRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
      <HeroSection onShopNow={handleShopNow} />
      <SecondaryHeroSection />
      <ShopByCategorySection categories={categories.filter((item) => item !== 'All')} />
      <ShopByColorSection />
      <FeaturedProductsSection
        sectionRef={featuredRef}
        products={featuredProducts}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onAddToCart={addToCart}
      />
      <CategoriesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <NewsletterSection />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          subtotal={subtotal}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
        />
      )}
    </div>
  )
}

export default StorefrontPage
