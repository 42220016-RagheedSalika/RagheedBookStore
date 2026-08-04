import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated, loading } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from || '/books'

  if (!loading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-shell max-w-md">
      <h1 className="section-title">Log in</h1>
      <p className="section-lead">
        Sign in to place orders and sync your account with the bookstore API.
      </p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-sm font-medium text-ink-800">Email</span>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-800">Password</span>
          <input
            required
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
          />
        </label>

        {error && (
          <p className="text-sm font-medium text-copper-600" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-700/80">
        New here?{' '}
        <Link to="/signup" className="font-medium text-sage-700 hover:text-sage-600">
          Create an account
        </Link>
      </p>
    </div>
  )
}
