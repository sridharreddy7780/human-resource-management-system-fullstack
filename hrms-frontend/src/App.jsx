import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterOrg from './pages/RegisterOrg'
import Dashboard from './pages/Dashboard'
import EmployeesPage from './pages/EmployeesPage'
import TeamsPage from './pages/TeamsPage'
import AuditLogsPage from './pages/AuditLogsPage'
import Nav from './components/Nav'
import { AuthContext } from './contexts/AuthContext'

// PrivateRoute wrapper
function PrivateRoute({ element }) {
  const { user, loading } = useContext(AuthContext)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
        <span className="ml-3 text-indigo-600 font-medium">Loading...</span>
      </div>
    )
  }

  return user ? element : <Navigate to="/login" />
}

export default function App() {
  return (
    <div className="app-bg min-h-screen flex flex-col">
      {/* Navigation */}
      <Nav />

      {/* Main content */}
      <main className="container mx-auto flex-1 py-6">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterOrg />} />

          {/* Protected routes */}
          <Route path="/" element={<PrivateRoute element={<Dashboard />} />} />
          <Route path="/employees" element={<PrivateRoute element={<EmployeesPage />} />} />
          <Route path="/teams" element={<PrivateRoute element={<TeamsPage />} />} />
          <Route path="/logs" element={<PrivateRoute element={<AuditLogsPage />} />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
