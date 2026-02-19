const testimonials = [
  {
    id: 1,
    name: 'Nurse Priya K.',
    role: 'Head Nurse, City Care',
    quote:
      'The fabric quality is excellent and stays comfortable through double shifts.',
  },
  {
    id: 2,
    name: 'Dr. Mina S.',
    role: 'Consultant, Nova Clinic',
    quote:
      'Our team switched to Alfa Uniforms for consistent fit and professional look.',
  },
  {
    id: 3,
    name: 'Lab Tech Arjun P.',
    role: 'Diagnostics Center',
    quote:
      'Lightweight, durable, and easy to maintain. Great for daily lab work.',
  },
]

function TestimonialsSection() {
  return (
    <section className='mb-8'>
      <div className='mb-4'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>
          Customer Voices
        </p>
        <h2 className='text-2xl font-bold sm:text-3xl'>What Professionals Say</h2>
      </div>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {testimonials.map((item) => (
          <article
            key={item.id}
            className='rounded-2xl border border-slate-200 bg-white p-5'
          >
            <p className='text-sm text-slate-600'>"{item.quote}"</p>
            <p className='mt-4 text-sm font-semibold text-slate-900'>{item.name}</p>
            <p className='text-xs text-slate-500'>{item.role}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
