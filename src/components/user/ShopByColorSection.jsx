import { Link } from 'react-router-dom'

const colorChoices = [
  { label: 'All', value: 'All', swatch: 'bg-slate-300' },
  { label: 'Blue', value: 'blue', swatch: 'bg-blue-500' },
  { label: 'Green', value: 'green', swatch: 'bg-emerald-500' },
  { label: 'Grey', value: 'grey', swatch: 'bg-slate-500' },
  { label: 'White', value: 'white', swatch: 'bg-white' },
  { label: 'Pink', value: 'pink', swatch: 'bg-pink-400' },
  { label: 'Red', value: 'red', swatch: 'bg-red-500' },
]

function ShopByColorSection() {
  return (
    <section className='mb-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
      <div className='mb-4'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>
          Personalize Style
        </p>
        <h2 className='text-2xl font-bold sm:text-3xl'>Shop by Color</h2>
      </div>

      <div className='grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7'>
        {colorChoices.map((choice) => (
          <Link
            key={choice.value}
            to={`/shop/color/${encodeURIComponent(choice.value)}`}
            className='flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
          >
            <span
              className={`h-4 w-4 rounded-full border border-slate-300 ${choice.swatch}`}
            />
            {choice.label}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ShopByColorSection
