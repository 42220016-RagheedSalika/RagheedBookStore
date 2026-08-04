import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const navigate = useNavigate()
  const { signup, isAuthenticated, loading } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && isAuthenticated) {
    return <Navigate to="/books" replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      await signup({
        name: form.name,
        email: form.email,
        password: form.password,
      })
      navigate('/books', { replace: true })
    } catch (err) {
      setError(err.message || 'Signup failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-shell max-w-md">
      <h1 className="section-title">Sign up</h1>
      <p className="section-lead">
        Create a RagheedBookStore account to check out and track your orders.
      </p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-sm font-medium text-ink-800">Full name</span>
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
          />
        </label>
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
            minLength={6}
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-800">Confirm password</span>
          <input
            required
            type="password"
            name="confirmPassword"
            minLength={6}
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
          />
        </label>

        {error && (
          <p className="text-sm font-medium text-copper-600" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-700/80">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-sage-700 hover:text-sage-600">
          Log in
        </Link>
      </p>
    </div>
  )
}
