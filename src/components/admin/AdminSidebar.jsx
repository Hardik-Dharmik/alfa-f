import { NavLink } from 'react-router-dom'

function AdminSidebar() {
  return (
    <aside className='border-r border-slate-200 bg-slate-900 p-5 text-slate-100'>
      <p className='text-xs uppercase tracking-[0.2em] text-slate-400'>Admin Panel</p>
      <h1 className='mt-1 text-xl font-bold'>Alfa Uniforms</h1>

      <nav className='mt-6 grid gap-2 text-sm'>
        <NavLink to='/admin' className='rounded-lg bg-slate-800 px-3 py-2 font-medium'>
          Dashboard
        </NavLink>
        <NavLink
          to='/'
          className='rounded-lg px-3 py-2 font-medium text-slate-300 hover:bg-slate-800'
        >
          Back to Store
        </NavLink>
      </nav>
    </aside>
  )
}

export default AdminSidebar
