import { Link, useParams } from 'react-router-dom'
import ProductCard from '../../components/user/ProductCard'
import { products } from '../../data/products'

function CategoryProductsPage({ search }) {
  const { categoryName = '' } = useParams()
  const selectedCategory = decodeURIComponent(categoryName)

  const filteredProducts = products.filter((item) => {
    const categoryMatch =
      item.category.toLowerCase() === selectedCategory.toLowerCase()
    const searchMatch = item.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    return categoryMatch && searchMatch
  })

  return (
    <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
      <section className='mb-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>
          Shop by Category
        </p>
        <h1 className='mt-2 text-3xl font-bold'>{selectedCategory}</h1>
        <p className='mt-2 text-sm text-slate-500'>
          Showing {filteredProducts.length} product(s)
        </p>
        <Link
          to='/'
          className='mt-4 inline-block rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700'
        >
          Back to Home
        </Link>
      </section>

      {filteredProducts.length === 0 && (
        <div className='rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500'>
          No products found for this category.
        </div>
      )}

      <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  )
}

export default CategoryProductsPage
