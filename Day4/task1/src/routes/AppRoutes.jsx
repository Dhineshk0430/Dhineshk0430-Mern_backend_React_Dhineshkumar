import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Profile from '../pages/Profile'
import Settings from '../pages/Settings'
import Student from '../pages/Student'
import NotFound from '../pages/NotFound'

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      {/* Nested Routes */}

      <Route path="/dashboard" element={<Dashboard />}>

        <Route path="profile" element={<Profile />} />

        <Route path="settings" element={<Settings />} />

      </Route>

      {/* Dynamic Route */}

      <Route path="/student/:id" element={<Student />} />

      {/* 404 Route */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default AppRoutes