import { Route, Routes } from 'react-router'
import AuthProvider from '../context/auth/AuthProvider'
import HocPage from '../pages/hoc/HocPage'
import ProfilePage from '../pages/hoc/ProfilePage'
import SettingsPage from '../pages/hoc/SettingsPage'
import NotFound from '../pages/NotFound'

const HocRoutes = () => {
  return (
    <Routes>
      <Route element={<AuthProvider />}>
        <Route index element={<HocPage />} />
        <Route path='profile' element={<ProfilePage />} />
        <Route path='settings' element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default HocRoutes