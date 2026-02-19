import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

function CartPage() {
  const { cart, updateQty, removeFromCart, subtotal } = useCart()

  return (
    <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
      <section className='rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
        <div className='mb-5 flex flex-wrap items-center justify-between gap-2'>
          <div>
            <h1 className='text-3xl font-bold'>Cart</h1>
            <p className='text-sm text-slate-500'>Review your selected products</p>
          </div>
          <Link
            to='/'
            className='rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50'
          >
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 && (
          <div className='rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500'>
            Your cart is empty.
          </div>
        )}

        {cart.length > 0 && (
          <div className='grid gap-5 lg:grid-cols-[1fr_320px]'>
            <div className='space-y-3'>
              {cart.map((item) => (
                <article
                  key={item.cartKey}
                  className='flex flex-col gap-3 rounded-2xl border border-slate-200 p-3 sm:flex-row sm:items-center'
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className='h-24 w-full rounded-lg object-cover sm:w-24'
                  />

                  <div className='flex-1'>
                    <h3 className='font-semibold'>{item.name}</h3>
                    <p className='text-sm text-slate-500'>
                      Size: {item.selectedSize} | Price: {`\u20B9${item.price}`}
                    </p>
                  </div>

                  <div className='flex items-center gap-2'>
                    <button
                      onClick={() => updateQty(item.cartKey, 'dec')}
                      className='h-8 w-8 rounded-md border border-slate-200 text-sm transition-all duration-200 hover:bg-slate-100'
                    >
                      -
                    </button>
                    <span className='w-6 text-center text-sm font-semibold'>{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.cartKey, 'inc')}
                      className='h-8 w-8 rounded-md border border-slate-200 text-sm transition-all duration-200 hover:bg-slate-100'
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartKey)}
                    className='rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50'
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <aside className='h-fit rounded-2xl border border-slate-200 bg-slate-50 p-4'>
              <h2 className='text-lg font-bold'>Order Summary</h2>
              <p className='mt-2 flex items-center justify-between text-sm text-slate-600'>
                <span>Total Price</span>
                <span className='font-semibold text-slate-900'>
                  {`\u20B9${subtotal.toFixed(2)}`}
                </span>
              </p>
              <Link
                to='/checkout'
                className='mt-4 block w-full rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800'
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  )
}

export default CartPage
