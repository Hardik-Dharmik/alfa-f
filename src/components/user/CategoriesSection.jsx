const landingCategories = [
  {
    id: 'men',
    title: 'Men',
    description: 'Tailored fits for clinical mobility',
    accent: 'from-sky-500 to-cyan-600',
    meta: '128 styles',
  },
  {
    id: 'women',
    title: 'Women',
    description: 'Comfort-first styles for long shifts',
    accent: 'from-rose-500 to-orange-500',
    meta: '176 styles',
  },
  {
    id: 'lab-coats',
    title: 'Lab Coats',
    description: 'Professional layers with practical storage',
    accent: 'from-indigo-500 to-violet-600',
    meta: '64 styles',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    description: 'Daily essentials for complete uniforms',
    accent: 'from-emerald-500 to-teal-600',
    meta: '92 add-ons',
  },
]

function CategoriesSection() {
  return (
    <section className='mb-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
      <div className='mb-5 flex items-end justify-between gap-3'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>
            Shop by Segment
          </p>
          <h2 className='text-2xl font-bold sm:text-3xl'>Categories</h2>
        </div>
        <a
          href='#'
          className='rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700'
        >
          Browse All
        </a>
      </div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {landingCategories.map((category) => (
          <article
            key={category.id}
            className='group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg'
          >
            <div
              className={`mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r ${category.accent}`}
            />
            <h3 className='text-lg font-semibold'>{category.title}</h3>
            <p className='mt-1 text-sm text-slate-500'>{category.description}</p>
            <div className='mt-4 flex items-center justify-between'>
              <span className='rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600'>
                {category.meta}
              </span>
              <button className='text-sm font-semibold text-slate-900'>Explore</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CategoriesSection
