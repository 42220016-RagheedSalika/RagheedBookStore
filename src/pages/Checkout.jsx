import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  payment: 'card',
}

export default function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, itemCount, subtotal, shipping, tax, total, placeOrder } =
    useCart()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!user) return
    setForm((current) => ({
      ...current,
      fullName: current.fullName || user.name || '',
      email: current.email || user.email || '',
    }))
  }, [user])

  if (itemCount === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.fullName.trim() || !form.email.trim() || !form.address.trim()) {
      setError('Please fill in name, email, and address.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const order = await placeOrder(form)
      navigate(`/order-confirmation/${order.id}`, { replace: true })
    } catch (err) {
      setError(err.message || 'Could not place order.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-shell max-w-4xl">
      <h1 className="section-title">Checkout</h1>
      <p className="section-lead">
        Enter your details to place an order. Totals are calculated and saved by
        the Node.js API (no real payment is processed).
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Full name</span>
            <input
              required
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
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
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Phone</span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">Address</span>
            <input
              required
              name="address"
              value={form.address}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-800">City</span>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 outline-none ring-sage-500 focus:ring-2"
            />
          </label>
          <fieldset>
            <legend className="text-sm font-medium text-ink-800">
              Payment method
            </legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {[
                { value: 'card', label: 'Card' },
                { value: 'cash', label: 'Cash on delivery' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-md px-3 py-2 text-sm font-medium ring-1 transition ${
                    form.payment === option.value
                      ? 'bg-sage-100 text-sage-700 ring-sage-500'
                      : 'bg-white text-ink-700 ring-ink-900/10'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={form.payment === option.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          {error && (
            <p className="text-sm font-medium text-copper-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? 'Placing order…'
                : `Place order · $${total.toFixed(2)}`}
            </button>
            <Link to="/cart" className="btn-secondary">
              Back to cart
            </Link>
          </div>
        </form>

        <aside className="h-fit rounded-lg border border-ink-900/10 bg-white p-5">
          <h2 className="font-display text-xl font-semibold text-ink-900">
            {items.length} title{items.length === 1 ? '' : 's'}
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 text-ink-700">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span className="shrink-0 font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-ink-900/10 pt-4 text-sm">
            <div className="flex justify-between text-ink-700">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-ink-700">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
            </div>
            <div className="flex justify-between text-ink-700">
              <dt>Tax</dt>
              <dd>${tax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-base font-semibold text-ink-900">
              <dt>Total</dt>
              <dd className="text-copper-600">${total.toFixed(2)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}
