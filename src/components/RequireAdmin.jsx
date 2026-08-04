import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RequireAdmin({ children }) {
  const { user, isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="page-shell">
        <p className="text-ink-700/80">Checking admin access…</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (user?.role !== 'admin') {
    return (
      <div className="page-shell max-w-xl">
        <h1 className="section-title">Admin only</h1>
        <p className="section-lead">
          This area is restricted to bookstore administrators.
        </p>
      </div>
    )
  }

  return children
}
