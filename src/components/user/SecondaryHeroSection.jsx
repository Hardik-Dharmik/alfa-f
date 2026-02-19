function SecondaryHeroSection() {
  return (
    <section className='mb-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:grid-cols-[1.4fr_1fr] sm:p-8'>
      <div>
        <p className='text-sm uppercase tracking-[0.2em] text-slate-500'>
          Team Packages
        </p>
        <h2 className='mt-2 text-3xl font-bold leading-tight sm:text-4xl'>
          Uniform Bundles for Clinics and Hospitals
        </h2>
        <p className='mt-3 max-w-2xl text-slate-600'>
          Outfit your full medical team with coordinated scrubs, lab coats, and
          accessories at volume-friendly prices.
        </p>
      </div>
      <div className='rounded-2xl bg-slate-900 p-5 text-white'>
        <p className='text-sm text-slate-300'>Bulk Offer</p>
        <p className='mt-1 text-2xl font-bold'>Save up to 20%</p>
        <p className='mt-2 text-sm text-slate-300'>
          On institutional orders above 100 units.
        </p>
      </div>
    </section>
  )
}

export default SecondaryHeroSection
