import RatingStars from '../../components/shared/RatingStars'
import { products } from '../../data/products'

function AdminDashboardPage() {
  return (
    <div>
      <h2 className='text-2xl font-bold'>Dashboard</h2>
      <p className='mt-1 text-sm text-slate-500'>
        Manage products and monitor storefront stats.
      </p>

      <section className='mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3'>
        <article className='rounded-2xl border border-slate-200 bg-white p-4'>
          <p className='text-sm text-slate-500'>Total Products</p>
          <p className='text-2xl font-bold'>{products.length}</p>
        </article>
        <article className='rounded-2xl border border-slate-200 bg-white p-4'>
          <p className='text-sm text-slate-500'>Categories</p>
          <p className='text-2xl font-bold'>
            {new Set(products.map((item) => item.category)).size}
          </p>
        </article>
        <article className='rounded-2xl border border-slate-200 bg-white p-4'>
          <p className='text-sm text-slate-500'>Average Price</p>
          <p className='text-2xl font-bold'>
            {`\u20B9${(
              products.reduce((sum, item) => sum + item.price, 0) / products.length
            ).toFixed(2)}`}
          </p>
        </article>
      </section>

      <section className='mt-5 rounded-2xl border border-slate-200 bg-white p-4'>
        <h3 className='text-lg font-bold'>Product List</h3>
        <div className='mt-3 overflow-x-auto'>
          <table className='min-w-full text-left text-sm'>
            <thead className='border-b border-slate-200 text-slate-500'>
              <tr>
                <th className='px-3 py-2'>Name</th>
                <th className='px-3 py-2'>Category</th>
                <th className='px-3 py-2'>Price</th>
                <th className='px-3 py-2'>Rating</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id} className='border-b border-slate-100'>
                  <td className='px-3 py-2 font-medium'>{item.name}</td>
                  <td className='px-3 py-2'>{item.category}</td>
                  <td className='px-3 py-2'>{`\u20B9${item.price}`}</td>
                  <td className='px-3 py-2'>
                    <RatingStars rating={item.rating} textClass='text-xs text-slate-600' />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default AdminDashboardPage
