import { useMemo, useRef, useState } from 'react'
import CategoriesSection from '../../components/user/CategoriesSection'
import FeaturedProductsSection from '../../components/user/FeaturedProductsSection'
import HeroSection from '../../components/user/HeroSection'
import NewsletterSection from '../../components/user/NewsletterSection'
import SecondaryHeroSection from '../../components/user/SecondaryHeroSection'
import ShopByCategorySection from '../../components/user/ShopByCategorySection'
import ShopByColorSection from '../../components/user/ShopByColorSection'
import TestimonialsSection from '../../components/user/TestimonialsSection'
import WhyChooseUsSection from '../../components/user/WhyChooseUsSection'
import { useCart } from '../../context/CartContext'
import { products } from '../../data/products'

function StorefrontPage({ search }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const featuredRef = useRef(null)
  const { addToCart } = useCart()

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

  const featuredProducts = filteredProducts.slice(0, 12)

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
    </div>
  )
}

export default StorefrontPage
