import { Link, useLocation } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../../context/auth/AuthContext'
import auth from '../../practice/advanced-react/high-order-components/auth'

const ProfileContent = () => {
  const auth = useContext(AuthContext)
  const location = useLocation()

  const navItems = [
    { path: '/hoc', label: 'Dashboard', icon: '🏠' },
    { path: '/hoc/profile', label: 'Profile', icon: '👤' },
    { path: '/hoc/settings', label: 'Settings', icon: '⚙️' },
  ]

  // Mock profile data
  const profileData = {
    username: auth?.username || 'User',
    email: `${auth?.username?.toLowerCase() || 'user'}@example.com`,
    memberSince: 'January 2024',
    role: 'Developer',
    bio: 'React developer learning Higher-Order Components and authentication patterns.',
    stats: {
      projects: 12,
      contributions: 48,
      followers: 256,
    },
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'HOC Patterns'],
  }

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
            {navItems.find((i) => i.path === location.pathname)?.label || 'Profile'}
          </h2>
        </header>

        {/* Page content */}
        <div className="p-4 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Profile sidebar card */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile header card */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm text-center">
                <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                  {auth?.username?.[0]?.toUpperCase() || 'U'}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{profileData.username}</h3>
                <p className="mt-1 text-sm text-gray-500">@{profileData.username.toLowerCase()}</p>
                <p className="mt-2 text-xs text-gray-400">Member since {profileData.memberSince}</p>
                <span className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">{profileData.role}</span>
              </div>

              {/* Stats cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Projects', value: profileData.stats.projects, icon: '📁', color: 'blue' },
                  { label: 'Contributions', value: profileData.stats.contributions, icon: '💡', color: 'green' },
                  { label: 'Followers', value: profileData.stats.followers, icon: '👥', color: 'purple' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-center">
                    <div className="text-2xl">{stat.icon}</div>
                    <p className="mt-1 text-2xl font-bold text-gray-800">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">🛠️ Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Main content area */}
            <div className="lg:col-span-2 space-y-6">
              {/* About section */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">📝 About</h3>
                <p className="text-gray-600 leading-relaxed">{profileData.bio}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email</p>
                    <p className="text-gray-800">{profileData.email}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Role</p>
                    <p className="text-gray-800">{profileData.role}</p>
                  </div>
                </div>
              </div>

              {/* Activity / Info cards */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">🔐 Auth Protection</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">✅ Protected by <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700 font-mono text-xs">auth</code> HOC</li>
                    <li className="flex items-center gap-2">✅ Redirects to login if unauthenticated</li>
                    <li className="flex items-center gap-2">✅ Access to AuthContext data</li>
                    <li className="flex items-center gap-2">✅ Props forwarded to wrapped component</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">📋 Profile Info</h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Username</dt>
                      <dd className="font-medium text-gray-800">{profileData.username}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Email</dt>
                      <dd className="font-medium text-gray-800">{profileData.email}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Member Since</dt>
                      <dd className="font-medium text-gray-800">{profileData.memberSince}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Role</dt>
                      <dd className="font-medium text-gray-800">{profileData.role}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Quick actions */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-800">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/hoc"
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:border-gray-300"
                  >
                    🏠 Back to Dashboard
                  </Link>
                  <Link
                    to="/hoc/settings"
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:border-gray-300"
                  >
                    ⚙️ Open Settings
                  </Link>
                  <button
                    onClick={auth?.handleLogout}
                    className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 transition hover:bg-red-100 hover:border-red-300"
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const ProfilePage = () => {
  const WrappedProfile = auth(ProfileContent)
  return <WrappedProfile />
}

export default ProfilePage