import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import BookCover from '../components/BookCover'
import BookCard from '../components/BookCard'
import QuantityStepper from '../components/QuantityStepper'
import { fetchBookById, fetchBooks } from '../api/bookstore'

export default function BookDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [book, setBook] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let cancelled = false
    setQuantity(1)
    setAdded(false)
    setLoading(true)
    setError('')

    async function load() {
      try {
        const data = await fetchBookById(id)
        if (cancelled) return
        setBook(data.book)
        const catalog = await fetchBooks({
          category: data.book.category,
          sort: 'rating',
        })
        if (cancelled) return
        setRelated(
          (catalog.books || [])
            .filter((item) => item.id !== data.book.id)
            .slice(0, 3),
        )
      } catch (err) {
        if (!cancelled) {
          setBook(null)
          setRelated([])
          setError(err.message || 'Book not found.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return (
      <div className="page-shell">
        <p className="text-ink-700/80">Loading book…</p>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="page-shell max-w-xl">
        <h1 className="section-title">Book not found</h1>
        <p className="section-lead">
          {error ||
            'That title is not in the catalog. Return to browse and pick another.'}
        </p>
        <Link to="/books" className="btn-primary mt-6">
          Back to browse
        </Link>
      </div>
    )
  }

  const handleAdd = () => {
    addToCart(book, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="page-shell">
      <Link
        to="/books"
        className="text-sm font-medium text-sage-700 hover:text-sage-600"
      >
        ← Back to browse
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[220px_1fr]">
        <BookCover
          title={book.title}
          author={book.author}
          color={book.coverColor}
          className="max-w-[220px]"
        />

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-sage-600">
            {book.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ink-900">
            {book.title}
          </h1>
          <p className="mt-2 text-lg text-ink-700/80">by {book.author}</p>
          <p className="mt-4 text-sm text-ink-700/70">
            ★ {book.rating.toFixed(1)} · {book.pages} pages ·{' '}
            {book.inStock ? (
              <span className="text-sage-700">In stock</span>
            ) : (
              <span className="text-copper-600">Out of stock</span>
            )}
          </p>
          <p className="mt-6 max-w-2xl text-ink-700/85">{book.description}</p>
          <p className="mt-6 font-display text-3xl font-semibold text-copper-600">
            ${book.price.toFixed(2)}
          </p>

          {book.inStock && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <button type="button" className="btn-primary" onClick={handleAdd}>
                Add to cart
              </button>
              <Link to="/cart" className="btn-secondary">
                View cart
              </Link>
            </div>
          )}

          {added && (
            <p className="mt-3 text-sm font-medium text-sage-700" role="status">
              Added {quantity} to your cart.
            </p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            More in {book.category}
          </h2>
          <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <BookCard book={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
