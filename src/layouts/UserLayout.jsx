import UserFooter from '../components/user/UserFooter'
import UserHeader from '../components/user/UserHeader'

function UserLayout({
  children,
  search,
  onSearchChange,
  cartCount,
  onCartClick,
}) {
  return (
    <div className="min-h-screen bg-[#f6f8f5] font-['Space_Grotesk',sans-serif] text-slate-900">
      <UserHeader
        search={search}
        onSearchChange={onSearchChange}
        cartCount={cartCount}
        onCartClick={onCartClick}
      />
      <main>{children}</main>
      <UserFooter />
    </div>
  )
}

export default UserLayout
