function HeroSection({ onShopNow }) {
  return (
    <section className='mb-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 text-white transition-all duration-300 sm:p-12'>
      <p className='text-sm uppercase tracking-[0.2em] text-slate-300'>
        Alfa Uniforms
      </p>
      <h1 className='mt-2 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl'>
        Premium Medical Scrubs for Professionals
      </h1>
      <p className='mt-3 max-w-2xl text-slate-300'>
        Trusted uniforms designed for long shifts, comfort, and performance in
        every clinical environment.
      </p>
      <button
        onClick={onShopNow}
        className='mt-6 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100'
      >
        Shop Now
      </button>
    </section>
  )
}

export default HeroSection
