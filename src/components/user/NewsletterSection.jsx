function NewsletterSection() {
  return (
    <section className='mb-8 rounded-3xl bg-gradient-to-r from-emerald-600 to-cyan-700 p-6 text-white sm:p-8'>
      <p className='text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100'>
        Stay Updated
      </p>
      <h2 className='mt-2 text-2xl font-bold sm:text-3xl'>
        Get New Arrivals and Offer Alerts
      </h2>
      <p className='mt-2 max-w-2xl text-sm text-emerald-50'>
        Join our mailing list for uniform drops, bundle deals, and seasonal
        discounts.
      </p>
      <div className='mt-4 flex flex-col gap-2 sm:flex-row sm:items-center'>
        <input
          type='email'
          placeholder='Enter your email'
          className='w-full rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm placeholder:text-emerald-100'
        />
        <button className='rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900'>
          Subscribe
        </button>
      </div>
    </section>
  )
}

export default NewsletterSection
