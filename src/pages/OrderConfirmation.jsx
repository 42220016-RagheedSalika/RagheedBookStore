import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { fetchOrderById } from '../api/bookstore'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const { lastOrder, setLastOrder } = useCart()
  const { isAuthenticated } = useAuth()
  const [order, setOrder] = useState(
    lastOrder && lastOrder.id === orderId ? lastOrder : null,
  )
  const [loading, setLoading] = useState(!order)
  const [error, setError] = useState('')

  useEffect(() => {
    if (order || !isAuthenticated) {
      setLoading(false)
      return undefined
    }

    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchOrderById(orderId)
        if (cancelled) return
        setOrder(data.order)
        setLastOrder(data.order)
        sessionStorage.setItem(
          'ragheed-bookstore-last-order',
          JSON.stringify(data.order),
        )
      } catch (err) {
        if (!cancelled) setError(err.message || 'Order not found.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [order, orderId, isAuthenticated, setLastOrder])

  if (loading) {
    return (
      <div className="page-shell max-w-xl">
        <p className="text-ink-700/80">Loading order…</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="page-shell max-w-xl">
        <h1 className="section-title">Order not found</h1>
        <p className="section-lead">
          {error ||
            'This confirmation is available after placing an order while logged in.'}
        </p>
        <Link to="/books" className="btn-primary mt-6">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="page-shell max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-sage-600">
        Order placed
      </p>
      <h1 className="section-title mt-2">Thank you, {order.customer.fullName}</h1>
      <p className="section-lead">
        Your order <span className="font-semibold text-ink-900">{order.id}</span>{' '}
        was saved to MySQL. A confirmation email would go to{' '}
        {order.customer.email}.
      </p>

      <div className="mt-8 rounded-lg border border-ink-900/10 bg-white p-5">
        <h2 className="font-display text-xl font-semibold text-ink-900">
          Order details
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-ink-700">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-ink-900/10 pt-4 text-base font-semibold text-ink-900">
          Total:{' '}
          <span className="text-copper-600">${order.total.toFixed(2)}</span>
        </p>
        <p className="mt-2 text-sm text-ink-700/70">
          Ship to {order.customer.address}
          {order.customer.city ? `, ${order.customer.city}` : ''} ·{' '}
          {order.customer.payment === 'card' ? 'Card' : 'Cash on delivery'}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/books" className="btn-primary">
          Continue shopping
        </Link>
        <Link to="/" className="btn-secondary">
          Back home
        </Link>
      </div>
    </div>
  )
}
