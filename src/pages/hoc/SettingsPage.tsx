import { Link, useLocation } from 'react-router'
import { useContext, useState } from 'react'
import { AuthContext } from '../../context/auth/AuthContext'
import auth from '../../practice/advanced-react/high-order-components/auth'

const SettingsContent = () => {
  const auth = useContext(AuthContext)
  const location = useLocation()
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'appearance'>('account')

  const navItems = [
    { path: '/hoc', label: 'Dashboard', icon: '🏠' },
    { path: '/hoc/profile', label: 'Profile', icon: '👤' },
    { path: '/hoc/settings', label: 'Settings', icon: '⚙️' },
  ]

  const settingsTabs = [
    { id: 'account', label: 'Account', icon: '👤' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'appearance', label: 'Appearance', icon: '🎨' },
  ]

  // Mock settings data
  const accountData = {
    username: auth?.username || 'User',
    email: `${auth?.username?.toLowerCase() || 'user'}@example.com`,
    displayName: auth?.username || 'User',
    bio: 'React developer learning HOC patterns.',
    timezone: 'Asia/Jakarta',
    language: 'Indonesian',
  }

  const securityData = {
    twoFA: false,
    lastPasswordChange: '2024-01-15',
    activeSessions: 3,
    loginHistory: [
      { device: 'Chrome on macOS', location: 'Jakarta, ID', time: '2 hours ago', current: true },
      { device: 'Firefox on Windows', location: 'Bandung, ID', time: '3 days ago', current: false },
      { device: 'Safari on iOS', location: 'Surabaya, ID', time: '1 week ago', current: false },
    ],
  }

  const notificationData = {
    email: true,
    push: true,
    marketing: false,
    security: true,
    weeklyDigest: true,
  }

  const appearanceData = {
    theme: 'system' as 'light' | 'dark' | 'system',
    compactMode: false,
    sidebarCollapsed: false,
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
            {navItems.find((i) => i.path === location.pathname)?.label || 'Settings'}
          </h2>
        </header>

        {/* Page content */}
        <div className="p-4 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Settings sidebar tabs */}
            <div className="lg:col-span-1">
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sticky top-24">
                <h3 className="mb-3 text-sm font-semibold text-gray-700 uppercase tracking-wider">Settings</h3>
                <nav className="space-y-1" role="navigation" aria-label="Settings categories">
                  {settingsTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                      aria-current={activeTab === tab.id ? 'page' : undefined}
                    >
                      <span aria-hidden="true">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Settings content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Account Tab */}
              {activeTab === 'account' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">👤 Account Settings</h3>
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block mb-1 text-sm font-medium text-gray-700">Username</label>
                          <input
                            type="text"
                            defaultValue={accountData.username}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            disabled
                          />
                          <p className="mt-1 text-xs text-gray-500">Username cannot be changed</p>
                        </div>
                        <div>
                          <label className="block mb-1 text-sm font-medium text-gray-700">Display Name</label>
                          <input
                            type="text"
                            defaultValue={accountData.displayName}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                        <input
                          type="email"
                          defaultValue={accountData.email}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Bio</label>
                        <textarea
                          defaultValue={accountData.bio}
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block mb-1 text-sm font-medium text-gray-700">Timezone</label>
                          <select
                            defaultValue={accountData.timezone}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                            <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                            <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                            <option value="UTC">UTC</option>
                          </select>
                        </div>
                        <div>
                          <label className="block mb-1 text-sm font-medium text-gray-700">Language</label>
                          <select
                            defaultValue={accountData.language}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <option value="Indonesian">Indonesian</option>
                            <option value="English">English</option>
                          </select>
                        </div>
                      </div>
                      <button className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 active:scale-95">
                        Save Changes
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">⚠️ Danger Zone</h4>
                    <p className="text-sm text-gray-600 mb-3">Once you delete your account, there is no going back. Please be certain.</p>
                    <button className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 hover:border-red-400">
                      Delete Account
                    </button>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">🔒 Security Settings</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                        <div>
                          <p className="font-medium text-gray-800">Two-Factor Authentication</p>
                          <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={securityData.twoFA}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                        <div>
                          <p className="font-medium text-gray-800">Last Password Change</p>
                          <p className="text-sm text-gray-500">{securityData.lastPasswordChange}</p>
                        </div>
                        <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                          Change Password
                        </button>
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">Active Sessions ({securityData.activeSessions})</p>
                        <div className="mt-3 space-y-3">
                          {securityData.loginHistory.map((session, index) => (
                            <div key={index} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                                  {session.device.includes('Chrome') ? '🌐' : session.device.includes('Firefox') ? '🦊' : '📱'}
                                </div>
                                <div>
                                  <p className="font-medium text-gray-800">{session.device}</p>
                                  <p className="text-sm text-gray-500">{session.location} • {session.time}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {session.current && (
                                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Current</span>
                                )}
                                <button className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                                  Revoke
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">🔔 Notification Preferences</h3>
                    <div className="space-y-4">
                      {[
                        { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                        { key: 'push', label: 'Push Notifications', desc: 'Receive browser push notifications' },
                        { key: 'security', label: 'Security Alerts', desc: 'Get notified about login attempts and security changes' },
                        { key: 'marketing', label: 'Marketing Emails', desc: 'Receive product updates and tips' },
                        { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Get a weekly summary of your activity' },
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-800">{item.label}</p>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={notificationData[item.key as keyof typeof notificationData]}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Appearance Tab */}
              {activeTab === 'appearance' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">🎨 Appearance</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">Theme</label>
                        <div className="grid grid-cols-3 gap-3">
                          {['light', 'dark', 'system'].map((theme) => (
                            <label key={theme} className={`relative cursor-pointer rounded-lg border-2 p-4 transition-colors ${appearanceData.theme === theme ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                              <input
                                type="radio"
                                name="theme"
                                value={theme}
                                defaultChecked={appearanceData.theme === theme}
                                className="sr-only"
                              />
                              <div className="flex flex-col items-center gap-2">
                                <div className={`h-12 w-16 rounded-lg border ${theme === 'dark' ? 'bg-gray-800' : theme === 'light' ? 'bg-white' : 'bg-gradient-to-r from-white to-gray-800'}`} />
                                <span className="text-sm font-medium capitalize text-gray-700">{theme}</span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-800">Compact Mode</p>
                            <p className="text-sm text-gray-500">Reduce spacing for denser layout</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={appearanceData.compactMode}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-800">Collapse Sidebar</p>
                            <p className="text-sm text-gray-500">Auto-collapse sidebar on desktop</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={appearanceData.sidebarCollapsed}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick actions at bottom */}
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
                    to="/hoc/profile"
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:border-gray-300"
                  >
                    👤 View Profile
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

const SettingsPage = () => {
  const WrappedSettings = auth(SettingsContent)
  return <WrappedSettings />
}

export default SettingsPage