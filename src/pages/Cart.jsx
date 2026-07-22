import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeFromCart, clearCart, subtotal, itemCount } = useCart()

  if (itemCount === 0) {
    return (
      <div className="page-shell max-w-xl">
        <h1 className="section-title">Your cart</h1>
        <p className="section-lead">
          The cart is empty. Browse the catalog and add a few titles.
        </p>
        <Link to="/books" className="btn-primary mt-6">
          Browse books
        </Link>
      </div>
    )
  }

  return (
    <div className="page-shell max-w-3xl">
      <h1 className="section-title">Your cart</h1>
      <p className="section-lead">
        {itemCount} item{itemCount === 1 ? '' : 's'} ready for checkout. Full
        checkout UI is refined in Part 2.
      </p>

      <ul className="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 py-4"
          >
            <div>
              <p className="font-display text-lg font-semibold text-ink-900">
                {item.title}
              </p>
              <p className="text-sm text-ink-700/70">
                Qty {item.quantity} · ${item.price.toFixed(2)} each
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-semibold text-copper-600">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="text-sm font-medium text-ink-700 hover:text-ink-900"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg font-semibold text-ink-900">
          Subtotal:{' '}
          <span className="text-copper-600">${subtotal.toFixed(2)}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-secondary" onClick={clearCart}>
            Clear cart
          </button>
          <button type="button" className="btn-primary" disabled title="Coming in Part 2">
            Checkout (Part 2)
          </button>
        </div>
      </div>
    </div>
  )
}
