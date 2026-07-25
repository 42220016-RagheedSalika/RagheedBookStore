import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import QuantityStepper from '../components/QuantityStepper'
import BookCover from '../components/BookCover'

export default function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shipping,
    tax,
    total,
    itemCount,
  } = useCart()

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
    <div className="page-shell max-w-4xl">
      <h1 className="section-title">Your cart</h1>
      <p className="section-lead">
        {itemCount} item{itemCount === 1 ? '' : 's'} ready for checkout. Orders
        over $50 ship free.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-5">
              <BookCover
                title={item.title}
                author={item.author}
                color={item.coverColor}
                className="w-16 shrink-0 !aspect-[2/3] !p-2 !text-[10px]"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Link
                    to={`/books/${item.id}`}
                    className="font-display text-lg font-semibold text-ink-900 hover:text-sage-700"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-ink-700/70">
                    {item.author} · ${item.price.toFixed(2)} each
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <QuantityStepper
                    value={item.quantity}
                    min={1}
                    onChange={(next) => updateQuantity(item.id, next)}
                  />
                  <p className="min-w-[4.5rem] font-semibold text-copper-600">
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
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-lg border border-ink-900/10 bg-white p-5">
          <h2 className="font-display text-xl font-semibold text-ink-900">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-ink-700">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-ink-700">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
            </div>
            <div className="flex justify-between text-ink-700">
              <dt>Tax (8%)</dt>
              <dd>${tax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-ink-900/10 pt-3 text-base font-semibold text-ink-900">
              <dt>Total</dt>
              <dd className="text-copper-600">${total.toFixed(2)}</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-col gap-2">
            <Link to="/checkout" className="btn-primary w-full">
              Proceed to checkout
            </Link>
            <button type="button" className="btn-secondary w-full" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
