function RatingStars({ rating, size = 'h-4 w-4', textClass = 'text-xs text-slate-600' }) {
  const roundedRating = Math.round(rating)

  return (
    <span className='inline-flex items-center gap-1.5'>
      <span className='inline-flex items-center gap-0.5' aria-hidden='true'>
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            viewBox='0 0 24 24'
            className={`${size} ${
              star <= roundedRating ? 'text-amber-500' : 'text-slate-300'
            }`}
            fill='currentColor'
          >
            <path d='M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z' />
          </svg>
        ))}
      </span>
      <span className={textClass}>{rating.toFixed(1)}</span>
    </span>
  )
}

export default RatingStars
