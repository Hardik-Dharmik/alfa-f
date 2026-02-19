import { useNavigate } from 'react-router-dom'
import RatingStars from '../shared/RatingStars'

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate()

  const goToDetails = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <article
      className='group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
      onClick={goToDetails}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          goToDetails()
        }
      }}
      role='button'
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
    >
      <img
        src={product.image}
        alt={product.name}
        className='h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105'
      />
      <div className='p-4'>
        <p className='text-xs font-semibold text-slate-500'>{product.category}</p>
        <h3 className='mt-1 text-base font-bold'>{product.name}</h3>
        <p className='mt-1 text-sm text-slate-500'>
          {product.color} | Sizes: {product.size.join(', ')}
        </p>
        <div className='mt-3 flex items-center justify-between'>
          <p className='text-lg font-bold'>{`\u20B9${product.price}`}</p>
          <RatingStars rating={product.rating} />
        </div>
        {onAddToCart && (
          <div className='mt-3 grid grid-cols-2 gap-2'>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onAddToCart(product)
              }}
              className='rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800'
            >
              Add to Cart
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                goToDetails()
              }}
              className='rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50'
            >
              View Details
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
