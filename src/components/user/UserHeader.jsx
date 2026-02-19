import { Link, NavLink } from 'react-router-dom'

function UserHeader({ search, onSearchChange, cartCount }) {
  return (
    <header className='sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur'>
      <div className='mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6'>
        <Link to='/' className='flex items-center gap-2 text-lg font-bold text-slate-900 transition-opacity duration-200 hover:opacity-80'>
          <span className='grid h-8 w-8 place-items-center rounded-lg bg-slate-900 text-xs font-semibold text-white'>
            AU
          </span>
          Alfa Uniforms
        </Link>

        <div className='order-3 w-full md:order-none md:flex-1'>
          <input
            type='text'
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder='Search products'
            className='w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
          />
        </div>

        <nav className='ml-auto flex items-center gap-2 text-sm'>
          <NavLink
            to='/'
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 font-medium transition-all duration-200 hover:bg-slate-100 ${
                isActive ? 'text-slate-900' : 'text-slate-700'
              }`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to='/cart'
            aria-label='Open cart page'
            className='relative rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100'
          >
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              className='inline h-4 w-4'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
            >
              <circle cx='9' cy='20' r='1' />
              <circle cx='18' cy='20' r='1' />
              <path d='M3 4h2l2 12h11l2-8H6' />
            </svg>
            <span className='ml-1'>Cart</span>
            <span className='ml-1 rounded-full bg-slate-900 px-1.5 py-0.5 text-xs text-white'>
              {cartCount}
            </span>
          </NavLink>
          <NavLink
            to='/admin'
            className='rounded-lg bg-slate-900 px-3 py-1.5 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800'
          >
            Admin Login
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default UserHeader
