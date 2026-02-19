import AdminSidebar from '../components/admin/AdminSidebar'

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100 font-['Space_Grotesk',sans-serif] text-slate-900">
      <div className='grid min-h-screen md:grid-cols-[240px_1fr]'>
        <AdminSidebar />
        <main className='p-4 sm:p-6'>{children}</main>
      </div>
    </div>
  )
}

export default AdminLayout
