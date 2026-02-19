function CartDrawer({ cart, subtotal, onClose, onUpdateQty }) {
  return (
    <div className='fixed inset-0 z-30'>
      <button
        className='absolute inset-0 bg-slate-900/35'
        onClick={onClose}
        aria-label='Close cart'
      />
      <aside className='absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white p-5 shadow-2xl'>
        <div className='mb-4 flex items-center justify-between'>
          <h3 className='text-xl font-bold'>Cart Summary</h3>
          <button
            onClick={onClose}
            className='rounded-lg border border-slate-200 px-3 py-1.5 text-sm'
          >
            Close
          </button>
        </div>

        <div className='grid gap-2'>
          {cart.length === 0 && (
            <p className='rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500'>
              Cart is empty.
            </p>
          )}
          {cart.map((item) => (
            <div
              key={item.id}
              className='flex items-center justify-between rounded-xl border border-slate-200 p-3'
            >
              <div>
                <p className='m-0 font-semibold'>{item.name}</p>
                <p className='m-0 text-sm text-slate-500'>₹{item.price} each</p>
              </div>
              <div className='flex items-center gap-2'>
                <button
                  onClick={() => onUpdateQty(item.id, 'dec')}
                  className='h-8 w-8 rounded-lg border border-slate-200'
                >
                  -
                </button>
                <span className='w-5 text-center text-sm'>{item.qty}</span>
                <button
                  onClick={() => onUpdateQty(item.id, 'inc')}
                  className='h-8 w-8 rounded-lg border border-slate-200'
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4'>
          <p className='m-0 flex items-center justify-between text-sm'>
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </p>
          <button className='mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white'>
            Place order
          </button>
        </div>
      </aside>
    </div>
  )
}

export default CartDrawer
