import { Link, useLocation } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../../context/auth/AuthContext'
import auth from '../../practice/advanced-react/high-order-components/auth'

const DashboardContent = () => {
  const auth = useContext(AuthContext)
  const location = useLocation()

  const navItems = [
    { path: '/hoc', label: 'Dashboard', icon: '🏠' },
    { path: '/hoc/profile', label: 'Profile', icon: '👤' },
    { path: '/hoc/settings', label: 'Settings', icon: '⚙️' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 hidden lg:block">
        <div className="flex h-16 items-center justify-center border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">HOC Dashboard</h1>
        </div>
        <nav className="p-4 space-y-1" role="navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-sm font-medium text-blue-700">{auth?.username?.[0]?.toUpperCase() || 'U'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{auth?.username || 'User'}</p>
              <p className="text-xs text-gray-500">Logged in</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar backdrop */}
      <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" aria-hidden="true" />

      {/* Main content */}
      <main className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-gray-200 bg-white px-4 lg:px-8">
          <h2 className="text-lg font-semibold text-gray-800">
            {navItems.find((i) => i.path === location.pathname)?.label || 'Dashboard'}
          </h2>
        </header>

        {/* Page content */}
        <div className="p-4 lg:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Welcome card */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Selamat datang, {auth?.username}!</h3>
                  <p className="mt-1 text-gray-500">Ini adalah dashboard yang dilindungi oleh Higher-Order Component (HOC) auth.</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-2xl">🛡️</div>
              </div>
            </div>

            {/* Stats cards */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Halaman Terlindungi</p>
                  <p className="mt-1 text-2xl font-bold text-gray-800">3</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-xl">📄</div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
              <div>
                  <p className="text-sm text-gray-500">HOC Pattern</p>
                  <p className="mt-1 text-2xl font-bold text-gray-800">auth</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-xl">⚡</div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Status Auth</p>
                  <p className="mt-1 text-2xl font-bold text-green-600">Aktif</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-xl">✅</div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-gray-800">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/hoc/profile"
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:border-gray-300"
                >
                  👤 Lihat Profile
                </Link>
                <Link
                  to="/hoc/settings"
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:border-gray-300"
                >
                  ⚙️ Buka Settings
                </Link>
                <button
                  onClick={auth?.handleLogout}
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 transition hover:bg-red-100 hover:border-red-300"
                >
                  🚪 Logout
                </button>
              </div>
            </div>

            {/* Info cards */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">📚 Tentang HOC</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">• Pola <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700 font-mono text-xs">auth(WrappedComponent)</code></li>
                <li className="flex items-start gap-2">• Mengecek <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700 font-mono text-xs">auth.isLogin</code> sebelum render</li>
                <li className="flex items-start gap-2">• Redirect ke login jika belum authenticated</li>
                <li className="flex items-start gap-2">• Meneruskan props ke component terbungkus</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">🔗 Navigasi</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2 text-blue-600 hover:text-blue-700">🏠 Dashboard (current)</li>
                <li className="flex items-center gap-2 text-blue-600 hover:text-blue-700">👤 Profile - info pengguna</li>
                <li className="flex items-center gap-2 text-blue-600 hover:text-blue-700">⚙️ Settings - pengaturan akun</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const HocPage = () => {
  const WrappedDashboard = auth(DashboardContent)
  return <WrappedDashboard />
}

export default HocPage