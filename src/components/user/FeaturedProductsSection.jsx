import ProductCard from './ProductCard'

function FeaturedProductsSection({
  sectionRef,
  products,
  categories,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onAddToCart,
}) {
  return (
    <section ref={sectionRef} className='mb-8'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
        <h2 className='text-2xl font-bold'>Featured Products</h2>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
        >
          <option value='popular'>Most Popular</option>
          <option value='rating'>Top Rated</option>
          <option value='price-low'>Price Low to High</option>
          <option value='price-high'>Price High to Low</option>
        </select>
      </div>

      <div className='mb-4 flex flex-wrap gap-2'>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 hover:-translate-y-0.5 ${
              activeCategory === category
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {products.length === 0 && (
        <div className='rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500'>
          No featured products match your search.
        </div>
      )}

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-4'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProductsSection
