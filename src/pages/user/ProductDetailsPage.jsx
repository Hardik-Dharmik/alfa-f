import { Link, useParams } from 'react-router-dom'
import RatingStars from '../../components/shared/RatingStars'
import { products } from '../../data/products'

function ProductDetailsPage() {
  const { productId = '' } = useParams()
  const product = products.find((item) => String(item.id) === String(productId))

  if (!product) {
    return (
      <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
        <div className='rounded-2xl border border-slate-200 bg-white p-6'>
          <h1 className='text-2xl font-bold'>Product not found</h1>
          <Link
            to='/'
            className='mt-4 inline-block rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700'
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
      <section className='rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
        <Link
          to='/'
          className='mb-4 inline-block rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700'
        >
          Back to Home
        </Link>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <img
            src={product.image}
            alt={product.name}
            className='h-full w-full rounded-2xl object-cover'
          />
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.15em] text-slate-500'>
              {product.category}
            </p>
            <h1 className='mt-2 text-3xl font-bold'>{product.name}</h1>
            <p className='mt-2 text-sm text-slate-600'>Color: {product.color}</p>
            <p className='text-sm text-slate-600'>Sizes: {product.size.join(', ')}</p>
            <div className='mt-2'>
              <RatingStars rating={product.rating} textClass='text-sm text-amber-700' />
            </div>
            <p className='mt-5 text-3xl font-bold'>{`\u20B9${product.price}`}</p>

            <div className='mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600'>
              Premium medical uniform designed for long shifts, breathability, and
              daily durability in clinical environments.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetailsPage
