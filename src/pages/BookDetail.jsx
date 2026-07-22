import { Link, useParams } from 'react-router-dom'
import { getBookById } from '../data/books'
import { useCart } from '../context/CartContext'
import BookCover from '../components/BookCover'

export default function BookDetail() {
  const { id } = useParams()
  const book = getBookById(id)
  const { addToCart } = useCart()

  if (!book) {
    return (
      <div className="page-shell max-w-xl">
        <h1 className="section-title">Book not found</h1>
        <p className="section-lead">
          That title is not in the catalog. Return to browse and pick another.
        </p>
        <Link to="/books" className="btn-primary mt-6">
          Back to browse
        </Link>
      </div>
    )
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
          <p className="mt-4 text-sm text-ink-700/70">Rating {book.rating} / 5</p>
          <p className="mt-6 max-w-2xl text-ink-700/85">{book.description}</p>
          <p className="mt-6 font-display text-3xl font-semibold text-copper-600">
            ${book.price.toFixed(2)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn-primary"
              onClick={() => addToCart(book)}
            >
              Add to cart
            </button>
            <Link to="/cart" className="btn-secondary">
              View cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
