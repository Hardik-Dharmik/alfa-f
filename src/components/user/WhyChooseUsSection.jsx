const features = [
  {
    id: 'fabric',
    title: 'Premium Fabric',
    description: 'Breathable materials made for daily wear and durability.',
    value: '240 GSM',
  },
  {
    id: 'shipping',
    title: 'Fast Shipping',
    description: 'Quick dispatch to keep your team ready without delays.',
    value: '24-48 hrs',
  },
  {
    id: 'returns',
    title: 'Easy Returns',
    description: 'Simple return process if sizing or fit is not perfect.',
    value: '7 days',
  },
  {
    id: 'payment',
    title: 'Secure Payment',
    description: 'Protected checkout experience for safe online purchases.',
    value: 'SSL',
  },
]

function WhyChooseUsSection() {
  return (
    <section className='mb-8 overflow-hidden rounded-3xl bg-slate-900 p-6 text-white sm:p-8'>
      <div className='mb-6 flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-300'>
            Alfa Uniforms Promise
          </p>
          <h2 className='text-2xl font-bold sm:text-3xl'>Why Choose Us</h2>
        </div>
        <p className='text-sm text-slate-300'>Designed for hospitals, clinics, and labs</p>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {features.map((feature) => (
          <article
            key={feature.id}
            className='rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur'
          >
            <p className='text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300'>
              {feature.value}
            </p>
            <h3 className='mt-1 text-lg font-semibold'>{feature.title}</h3>
            <p className='mt-2 text-sm text-slate-300'>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUsSection
