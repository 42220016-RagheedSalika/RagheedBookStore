import { Link } from 'react-router-dom'
import BookCover from './BookCover'
import { useCart } from '../context/CartContext'

export default function BookCard({ book, showAdd = true }) {
  const { addToCart } = useCart()

  return (
    <article className="group flex h-full flex-col">
      <Link to={`/books/${book.id}`} className="block">
        <BookCover
          title={book.title}
          author={book.author}
          color={book.coverColor}
          className="max-w-[200px] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg"
        />
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs font-medium uppercase tracking-wide text-sage-600">
          {book.category}
        </p>
        <Link to={`/books/${book.id}`}>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink-900 transition group-hover:text-sage-700">
            {book.title}
          </h3>
        </Link>
        <p className="text-sm text-ink-700/70">{book.author}</p>
        <p className="mt-1 text-sm text-ink-700/60">★ {book.rating.toFixed(1)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <p className="font-semibold text-copper-600">${book.price.toFixed(2)}</p>
          {showAdd && (
            <button
              type="button"
              className="btn-primary px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!book.inStock}
              onClick={() => addToCart(book)}
            >
              {book.inStock ? 'Add to cart' : 'Out of stock'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
