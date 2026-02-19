import { Link } from 'react-router-dom'

function ShopByCategorySection({ categories }) {
  return (
    <section className='mb-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
      <div className='mb-4'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>
          Explore Collection
        </p>
        <h2 className='text-2xl font-bold sm:text-3xl'>Shop by Category</h2>
      </div>

      <div className='flex flex-wrap gap-2'>
        {categories.map((category) => (
          <Link
            key={category}
            to={`/shop/category/${encodeURIComponent(category)}`}
            className='rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ShopByCategorySection
